import { Amplify } from 'aws-amplify'
import { fetchAuthSession, getCurrentUser, signIn, signOut, signUp } from '@aws-amplify/auth'
import type { User } from '../types/Todo'

const config = { Auth: { Cognito: { userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID, userPoolClientId: import.meta.env.VITE_COGNITO_CLIENT_ID } } }
Amplify.configure(config)

function message(error: unknown) { return error instanceof Error ? error.message : 'Something went wrong. Please try again.' }
export async function register(name: string, email: string, password: string) { try { await signUp({ username: email, password, options: { userAttributes: { email, name } } }); return 'Registration successful. Check your email to confirm your account, then sign in.' } catch (e) { throw new Error(message(e)) } }
export async function login(email: string, password: string) { try { const result = await signIn({ username: email, password }); if (!result.isSignedIn) throw new Error('Please complete the Cognito sign-in step, such as email confirmation.'); } catch (e) { throw new Error(message(e)) } }
export async function logout() { await signOut() }
export async function currentUser(): Promise<User | null> { try { const user = await getCurrentUser(); const session = await fetchAuthSession(); const payload = session.tokens?.idToken?.payload; return { username: user.username, email: typeof payload?.email === 'string' ? payload.email : user.username, name: typeof payload?.name === 'string' ? payload.name : undefined } } catch { return null } }
export async function accessToken(): Promise<string> { const session = await fetchAuthSession(); const token = session.tokens?.accessToken?.toString(); if (!token) throw new Error('Your session has expired. Please sign in again.'); return token }
