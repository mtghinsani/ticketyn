import { cookies } from 'next/headers';
import { getDb, User } from './db';

export async function getSessionUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const userId = cookieStore.get('user_id')?.value;
  if (!userId) return null;
  
  const db = getDb();
  return db.USERS.find(u => u.user_id === userId) || null;
}

export async function login(email: string) {
  const db = getDb();
  const user = db.USERS.find(u => u.email === email);
  if (user) {
    const cookieStore = await cookies();
    cookieStore.set('user_id', user.user_id, { path: '/' });
    return user;
  }
  return null;
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('user_id');
}
