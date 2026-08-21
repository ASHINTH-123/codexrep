# Frontend

Copy `.env.example` to `.env`, fill in all four public values, then run `npm install` and `npm run dev`. `VITE_COGNITO_USER_POOL_ID` and `VITE_COGNITO_CLIENT_ID` identify the browser app in Cognito; `VITE_AWS_REGION` is its region; `VITE_API_URL` is the deployed API Gateway stage URL, without a trailing slash. These values are safe to expose, unlike AWS access keys—do not create or use keys in this app.

The centralized `src/services/todoService.ts` obtains the Cognito access JWT and sends `Authorization: Bearer <token>` for every API request. Cognito configuration uses Amplify Auth in `src/services/authService.ts`.
