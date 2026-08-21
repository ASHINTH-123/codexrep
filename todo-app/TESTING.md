# Testing checklist

Before tests, complete AWS setup, create `frontend/.env`, and run `npm install && npm run dev` in `frontend`.

1. Register a new email account; confirm the Cognito email message if required.
2. Log in and verify the dashboard shows the account name/email.
3. Create a title and description; it should appear with a creation date.
4. Refresh the page; the todo should reload.
5. Edit its title/description and save.
6. Click **Complete**, verify the crossed-out state, then **Mark incomplete**.
7. Delete it and verify the empty state appears.
8. Log out, refresh, and verify the dashboard is inaccessible.
9. In an API client, call the invoke URL without `Authorization`; API Gateway should return 401/403 and Lambda should not run.
10. Create a todo as User A, log out, then log in as User B. User B must see no User A todo. Do not test isolation by passing a `userId`: the API has no such input.

If a request fails, inspect the browser Network response, API Gateway deployment/authorizer configuration, and the relevant Lambda CloudWatch log. AWS connectivity cannot be verified without your AWS account.
