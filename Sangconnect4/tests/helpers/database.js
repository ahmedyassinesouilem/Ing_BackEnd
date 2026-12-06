// Utilisé uniquement par d'éventuels tests branchés sur la vraie base MySQL de test
// (sangconnect_test). Les tests fournis mockent les repositories et n'en ont pas besoin.
import prisma from "../../src/database/prisma.js";

export { prisma };

export async function cleanDatabase() {
    // Supprimer d'abord les entités dépendantes, puis les entités référencées.
    await prisma.donneur.deleteMany();
    await prisma.user.deleteMany();
}
