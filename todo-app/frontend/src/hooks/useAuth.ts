import { useEffect, useState } from 'react'
import { currentUser, logout } from '../services/authService'
import type { User } from '../types/Todo'
export function useAuth() { const [user, setUser] = useState<User | null>(null); const [loading, setLoading] = useState(true); useEffect(() => { currentUser().then(setUser).finally(() => setLoading(false)) }, []); return { user, loading, setUser, logout: async () => { await logout(); setUser(null) } } }
