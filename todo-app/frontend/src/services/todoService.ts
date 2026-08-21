import { accessToken } from './authService'
import type { Todo, TodoInput } from '../types/Todo'
const baseUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')
async function request<T>(path: string, method: string, body?: unknown): Promise<T> { if (!baseUrl) throw new Error('VITE_API_URL is missing. Copy .env.example to .env and configure it.'); const response = await fetch(`${baseUrl}${path}`, { method, headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.message || (response.status === 401 ? 'Your session is not authorized. Please sign in again.' : 'The Todo service could not complete your request.')); return data as T }
export const getTodos = () => request<Todo[]>('/todos', 'GET')
export const createTodo = (todo: TodoInput) => request<Todo>('/todos', 'POST', todo)
export const updateTodo = (todoId: string, todo: TodoInput) => request<Todo>(`/todos/${encodeURIComponent(todoId)}`, 'PUT', todo)
export const deleteTodo = (todoId: string) => request<{ message: string }>(`/todos/${encodeURIComponent(todoId)}`, 'DELETE')
