import { Router } from 'express';
import { fetchSingleProduct, searchProducts } from '../controllers/priceController.js';

const router = Router();

router.post('/search', searchProducts);
router.post('/product', fetchSingleProduct);

export default router;
