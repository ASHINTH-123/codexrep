import type { User } from '../types/Todo'
export function Navbar({user,onLogout}:{user:User;onLogout:()=>void}) { return <header><strong>✓ Todo App</strong><div><span>{user.name || user.email || user.username}</span><button className="secondary" onClick={onLogout}>Log out</button></div></header> }
