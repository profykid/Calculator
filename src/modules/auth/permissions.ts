import { UserRole } from '@prisma/client';

export function canWrite(role: UserRole) {
  return role === UserRole.ADMIN || role === UserRole.INSPECTOR;
}
