# Deployment

## Local development

AWS resources must already exist. Copy `frontend/.env.example` to `frontend/.env`, add public identifiers/URL, then run:
```bash
cd todo-app/frontend
npm install
npm run dev
```
This starts only Vite; API Gateway and Lambda remain the backend.

## Production

1. Create DynamoDB, Cognito, Lambdas, and REST API using the root README and `aws/` guides.
2. Set Lambda `ALLOWED_ORIGIN` to the eventual HTTPS frontend domain.
3. Set production `VITE_AWS_REGION`, `VITE_COGNITO_USER_POOL_ID`, `VITE_COGNITO_CLIENT_ID`, and `VITE_API_URL` as build environment values.
4. Build `npm ci && npm run build` in `frontend` and deploy `frontend/dist`.
5. AWS Amplify Hosting can host this static Vite site; configure its build settings and environment variables. It is optional—the app does not depend on Amplify Hosting.
6. Test all items in `TESTING.md` after deployment.
