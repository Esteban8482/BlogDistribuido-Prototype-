import type { User } from '@/lib/types';
import { users } from '@/lib/mock-data';

// This is a mock auth system. In a real app, you'd use a proper authentication provider.
// For this demo, we'll simulate a logged-in user.
// You can change the role here to see the different views.
const MOCK_ROLE: 'student' | 'professor' = 'student';

/**
 * Gets the "currently logged-in" user.
 * @returns A promise that resolves to the current user object or null.
 */
export async function getCurrentUser(): Promise<User | null> {
  // In a real app, you'd get this from a session, cookie, or token.
  return users.find((u) => u.role === MOCK_ROLE) ?? null;
}
