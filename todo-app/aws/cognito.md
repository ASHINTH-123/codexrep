# Cognito User Pool

1. Go to **Cognito → User pools → Create user pool**.
2. Select **Email** as the sign-in option. Under required attributes, require `email`; the app also stores optional `name`.
3. Use a password policy suitable for your project (the UI requires at least 8 characters). Keep email verification enabled for real accounts.
4. Create the pool. In its overview, copy **User pool ID** to `VITE_COGNITO_USER_POOL_ID`.
5. Open **App integration → App clients → Create app client**. Make a public single-page-app client and **do not generate a client secret**; browsers cannot keep a secret. Copy **Client ID** to `VITE_COGNITO_CLIENT_ID`.
6. Keep the user pool in the same region as Lambda/API Gateway; enter this region in `VITE_AWS_REGION`.
