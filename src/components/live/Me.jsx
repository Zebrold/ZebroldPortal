// The signed-in person's name, title and initials, for the portal frames.
import { roles, useSession } from '../../lib/auth.js';
import { initials } from './ui.jsx';

export function MeName() {
  const user = useSession();
  return user ? user.name : null;
}

export function MeTitle() {
  const user = useSession();
  if (!user) return null;
  return user.title || [roles[user.role]?.label, user.department].filter(Boolean).join(' · ');
}

export function MeInitials() {
  const user = useSession();
  return initials(user?.name);
}
