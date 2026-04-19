import * as cheerio from 'cheerio';

const asinRegex = /(?:dp|gp\/product)\/([A-Z0-9]{10})/i;

export function extractAsinFromUrl(url) {
  if (!url) return null;
  const match = url.match(asinRegex);
  return match ? match[1].toUpperCase() : null;
}

export function normalizePrice(priceText) {
  if (!priceText) return null;
  const numeric = priceText.replace(/[^0-9.,]/g, '').replace(/,/g, '');
  const value = Number.parseFloat(numeric);
  return Number.isFinite(value) ? value : null;
}

export function parseAmazonSearch(html) {
  const $ = cheerio.load(html);
  const results = [];

  $('[data-component-type="s-search-result"]').each((_, element) => {
    const isSponsored = $(element).text().toLowerCase().includes('sponsored');
    if (isSponsored) return;

    const asin = ($(element).attr('data-asin') || '').trim();
    if (!asin) return;

    const title = $(element).find('h2 span').first().text().trim();
    const relativeUrl = $(element).find('h2 a').attr('href');
    const image = $(element).find('img.s-image').attr('src') || null;

    const priceWhole = $(element).find('.a-price .a-price-whole').first().text();
    const priceFraction = $(element).find('.a-price .a-price-fraction').first().text();
    const price = normalizePrice(`${priceWhole}.${priceFraction}`);

    const ratingText = $(element).find('.a-icon-alt').first().text();
    const rating = ratingText ? Number.parseFloat(ratingText) : null;
    const reviewsText = $(element).find('.a-size-base.s-underline-text').first().text();
    const reviewsCount = normalizeReviewCount(reviewsText);

    if (!title || price === null || !relativeUrl) return;

    results.push({
      asin,
      title,
      image,
      productUrl: `https://www.amazon.com${relativeUrl}`,
      price,
      rating,
      reviewsCount,
      availability: null,
      shippingInfo: null
    });
  });

  return dedupeByAsin(results);
}

export function parseAmazonProduct(html, fallbackAsin = null) {
  const $ = cheerio.load(html);

  const canonical = $('link[rel="canonical"]').attr('href') || '';
  const asin = extractAsinFromUrl(canonical) || fallbackAsin;

  const title = $('#productTitle').text().trim() || $('h1 span').first().text().trim();
  const image = $('#landingImage').attr('src') || $('#imgBlkFront').attr('src') || null;

  const priceCandidates = [
    $('#priceblock_dealprice').text(),
    $('#priceblock_ourprice').text(),
    $('.a-price .a-offscreen').first().text(),
    $('#corePrice_feature_div .a-price .a-offscreen').first().text()
  ];
  const price = priceCandidates.map(normalizePrice).find((v) => v !== null) ?? null;

  const ratingText = $('#acrPopover').attr('title') || $('.a-icon-alt').first().text();
  const rating = ratingText ? Number.parseFloat(ratingText) : null;

  const reviewsText = $('#acrCustomerReviewText').text();
  const reviewsCount = normalizeReviewCount(reviewsText);

  const availability = $('#availability span').first().text().trim() || null;
  const shippingInfo = $('#mir-layout-DELIVERY_BLOCK-slot-PRIMARY_DELIVERY_MESSAGE_LARGE span').first().text().trim() || null;

  if (!asin || !title || price === null) {
    return null;
  }

  return {
    asin,
    title,
    image,
    productUrl: canonical || `https://www.amazon.com/dp/${asin}`,
    price,
    rating,
    reviewsCount,
    availability,
    shippingInfo
  };
}

function dedupeByAsin(items) {
  const map = new Map();
  for (const item of items) {
    map.set(item.asin, item);
  }
  return [...map.values()];
}

function normalizeReviewCount(text) {
  if (!text) return null;
  const parsed = Number.parseInt(text.replace(/[^0-9]/g, ''), 10);
  return Number.isFinite(parsed) ? parsed : null;
}
