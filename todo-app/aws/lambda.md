# Lambda and IAM

Create four functions in **Lambda → Create function**: `getTodos`, `createTodo`, `updateTodo`, `deleteTodo`. Select **Author from scratch**, runtime **Node.js 22.x**, then upload code as described in `backend/README.md`. For each, add environment variable `TODO_TABLE_NAME=TodoTable`; set `ALLOWED_ORIGIN` to the frontend address. API Gateway triggers are added when integrations are configured.

Attach an execution role with CloudWatch Logs permissions plus this DynamoDB policy (replace region/account):
```json
{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":["dynamodb:Query","dynamodb:PutItem","dynamodb:UpdateItem","dynamodb:DeleteItem"],"Resource":"arn:aws:dynamodb:REGION:ACCOUNT_ID:table/TodoTable"}]}
```
Use Query for get, PutItem for create, UpdateItem for update, and DeleteItem for delete. Do not put AWS credentials in Lambda source or the frontend.
