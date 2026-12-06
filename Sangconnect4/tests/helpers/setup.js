import { vi } from "vitest";

// Aucun test ne doit ouvrir une connexion à MySQL : le client Prisma est remplacé.
vi.mock("../../src/database/prisma.js", () => ({ default: {} }));
