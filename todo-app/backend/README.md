# Lambda deployment

Each directory contains `index.mjs` and its own `package.json`. For each function, run `npm install --omit=dev` inside that directory, zip its **contents** (including `node_modules`), upload the zip to the matching Lambda, and set handler to `index.handler`. Use Node.js 22.x.

Set `TODO_TABLE_NAME=TodoTable`; optionally set `ALLOWED_ORIGIN` to your Vite/production site URL. The handlers read `event.requestContext.authorizer.claims.sub`, populated only after API Gateway's Cognito authorizer validates a token. Therefore a caller cannot choose a different `userId`. Update/delete use `{ userId from JWT, todoId from path }`, so the DynamoDB key itself enforces ownership.
