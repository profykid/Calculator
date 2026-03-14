import { prisma } from '@/lib/db/prisma';

export async function getCompanyById(companyId: string) {
  return prisma.company.findUnique({ where: { id: companyId } });
}
