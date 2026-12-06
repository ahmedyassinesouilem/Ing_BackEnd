import { describe, it, expect, vi } from "vitest";

vi.mock("../../src/repositories/donneur.repository.js", () => ({
    findAll: vi.fn(), findById: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn()
}));

import * as repo from "../../src/repositories/donneur.repository.js";
import * as service from "../../src/services/donneur.service.js";
import { donneurs } from "../helpers/fixtures.js";

describe("donneur.service", () => {
    it("getAll retourne tous les donneurs", async () => {
        repo.findAll.mockResolvedValue(donneurs);
        expect(await service.getAll()).toEqual(donneurs);
    });

    it("getAll filtre par groupe sanguin", async () => {
        repo.findAll.mockResolvedValue(donneurs);
        expect(await service.getAll({ groupeSanguin: "O+" })).toEqual([donneurs[1]]);
    });

    it("getById retourne le donneur trouvé", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        expect(await service.getById(1)).toEqual(donneurs[0]);
    });

    it("getById lève une erreur 404 si introuvable", async () => {
        repo.findById.mockResolvedValue(null);
        await expect(service.getById(99)).rejects.toMatchObject({ statusCode: 404 });
    });

    it("update ne modifie pas un donneur inexistant", async () => {
        repo.findById.mockResolvedValue(null);
        await expect(service.update(99, { nom: "X" })).rejects.toMatchObject({ statusCode: 404 });
        expect(repo.update).not.toHaveBeenCalled();
    });

    it("remove supprime un donneur existant", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        await service.remove(1);
        expect(repo.remove).toHaveBeenCalledWith(1);
    });
});
