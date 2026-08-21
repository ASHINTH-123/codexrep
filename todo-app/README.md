# AWS Serverless Todo App

A beginner-friendly React + TypeScript Todo app. Cognito handles accounts, API Gateway validates JWTs and four Lambda functions persist per-user todos in DynamoDB. No passwords, AWS access keys, Express server, or database credentials are used by the browser.

## Project map

- `frontend/` — Vite React app; see [its README](frontend/README.md).
- `backend/lambdas/` — one handler per REST operation; see [backend guide](backend/README.md).
- `aws/` — focused AWS console instructions.
- [BEGINNER_GUIDE.md](BEGINNER_GUIDE.md) — architecture in plain language.
- [TESTING.md](TESTING.md) — manual checks.
- [DEPLOYMENT.md](DEPLOYMENT.md) — local vs production deployment.

## Manual AWS setup, in order

1. **Create an AWS account.** Go to [aws.amazon.com](https://aws.amazon.com/), create an account, sign in to the AWS Console, and pick one region (for example `us-east-1`). Keep all resources in that region.
2. **Create DynamoDB.** In **DynamoDB → Tables → Create table**, use `TodoTable`, partition key `userId` (String), and sort key `todoId` (String). Keep defaults/on-demand capacity. Details: [aws/dynamodb.md](aws/dynamodb.md).
3. **Create Cognito.** In **Cognito → User pools → Create user pool**, select email sign-in, require email, and create an app client **without a client secret**. Copy the pool ID and client ID. Details: [aws/cognito.md](aws/cognito.md).
4. **Create four Lambdas.** In **Lambda → Create function**, choose Node.js 22.x, make `getTodos`, `createTodo`, `updateTodo`, and `deleteTodo`, then upload each matching folder after `npm install --omit=dev`. Set `TODO_TABLE_NAME=TodoTable` and `ALLOWED_ORIGIN=http://localhost:5173`. Attach least-privilege DynamoDB permissions. Details: [aws/lambda.md](aws/lambda.md).
5. **Create REST API Gateway.** In **API Gateway → REST API**, add `/todos` GET→getTodos and POST→createTodo; add child `/{todoId}` PUT→updateTodo and DELETE→deleteTodo. Create a Cognito User Pool authorizer, set it on every method, enable CORS, deploy, and copy the stage invoke URL. Details: [aws/api-gateway.md](aws/api-gateway.md).
6. **Configure frontend.** Copy `frontend/.env.example` to `frontend/.env`. Values come from the region selector, Cognito pool overview, Cognito app integration/app client, and API Gateway deployment stage. Never add AWS keys.
7. **Run it locally.**
   ```bash
   cd todo-app/frontend
   npm install
   npm run dev
   ```
   Open the printed `http://localhost:5173` address. Build with `npm run build`.
8. **Test.** Register, confirm Cognito's email if enabled, log in, create/edit/complete/delete a todo, then log out. Follow the full cases in [TESTING.md](TESTING.md).

AWS resources are not created by this source repository; they require your AWS account and may incur charges.
