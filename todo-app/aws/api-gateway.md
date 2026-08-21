# API Gateway REST API

1. Open **API Gateway → Create API → REST API** (not private), then create it.
2. Create resource `/todos`. Add `GET` integrated with `getTodos` and `POST` integrated with `createTodo`, using Lambda proxy integration.
3. Under `/todos`, create resource `/{todoId}`. Add `PUT`→`updateTodo` and `DELETE`→`deleteTodo`, also proxy integrations.
4. In **Authorizers**, create a **Cognito User Pool** authorizer using your pool and token source `Authorization`. For every method, open **Method Request**, set Authorization to this authorizer. API Gateway validates the JWT before Lambda is invoked.
5. Select `/todos`, choose **Enable CORS** and allow your development/production origins, headers `Content-Type,Authorization`, and methods `GET,POST,PUT,DELETE,OPTIONS`. Repeat/ensure CORS covers `/{todoId}`. For production, replace `*` with your site domain in Lambda `ALLOWED_ORIGIN`.
6. **Deploy API** to a new stage such as `prod`. Copy its invoke URL (for example `https://abc.execute-api.us-east-1.amazonaws.com/prod`) to `VITE_API_URL`, then restart Vite.

Route map: `GET /todos` → getTodos; `POST /todos` → createTodo; `PUT /todos/{todoId}` → updateTodo; `DELETE /todos/{todoId}` → deleteTodo. Every route requires the same Cognito authorizer.
