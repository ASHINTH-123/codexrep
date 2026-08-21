# Deployment notes

Use the manual setup order in the root README. Build the frontend with `cd frontend && npm ci && npm run build`; upload the resulting `dist/` directory to a static host. AWS Amplify Hosting is a beginner-friendly option: connect the repository in **Amplify → New app → Host web app**, set the four `VITE_*` values in Amplify environment variables, and use build command `npm ci && npm run build` with output `dist`. Alternatively use S3 + CloudFront.

After hosting, update every Lambda's `ALLOWED_ORIGIN` to the exact HTTPS site origin, redeploy API Gateway if its CORS configuration changed, and rebuild/redeploy the frontend with the final API URL. Local development remains `npm install && npm run dev` inside `frontend`; it still calls deployed AWS services.
