# Beginner guide

## The pieces

- **React** is the screen the user clicks.
- **Cognito** is the managed sign-up and login system; it stores passwords, not this app.
- **JWT** is a short signed proof that the user logged in.
- **API Gateway** is the guarded door to backend code.
- **Lambda** is backend code that runs only when API Gateway calls it.
- **DynamoDB** is the database table.

```text
User → React → Cognito → JWT → API Gateway → Lambda → DynamoDB
```

## What happens

1. **Log in:** React sends email/password directly to Cognito through Amplify. Cognito returns a session containing a JWT; React never handles an AWS secret.
2. **Open dashboard:** React asks the todo service for `/todos`, attaching `Authorization: Bearer <JWT>`. API Gateway validates it, then getTodos reads the Cognito `sub` and queries only that partition.
3. **Create:** createTodo ignores any possible browser user ID, creates a UUID and timestamp, and stores the item under the JWT user's `sub`.
4. **Edit or complete:** updateTodo uses both the JWT `sub` and path todo ID as DynamoDB's composite key. It cannot update a record in another user's partition.
5. **Delete:** deleteTodo uses that same protected key and reports not found if it does not exist.
6. **Log out:** Amplify removes the local Cognito session; the protected dashboard disappears.

This app is serverless because no traditional server runs continuously. AWS runs Lambda only for requests.
