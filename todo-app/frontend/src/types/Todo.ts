export interface Todo { userId: string; todoId: string; title: string; description?: string; completed: boolean; createdAt: string; updatedAt?: string }
export interface TodoInput { title: string; description?: string; completed?: boolean }
export interface User { username: string; email?: string; name?: string }
