# DynamoDB

In the selected region open **DynamoDB → Tables → Create table**. Enter table name `TodoTable`, partition key `userId` (String), sort key `todoId` (String), and choose **On-demand** capacity for a simple first project. Create the table. Do not add a user ID from the frontend: Lambda writes the Cognito `sub` as `userId`.

The composite primary key makes each query for `userId` return only that account's records. Expected attributes: `userId`, `todoId`, `title`, `description`, `completed`, `createdAt`, and `updatedAt`.
