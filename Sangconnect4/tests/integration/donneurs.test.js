import { describe, it, expect, vi } from "vitest";
import request from "supertest";

vi.mock("../../src/repositories/donneur.repository.js", () => ({
    findAll: vi.fn(), findById: vi.fn(), create: vi.fn(), update: vi.fn(), remove: vi.fn()
}));

import * as repo from "../../src/repositories/donneur.repository.js";
import app from "../../src/app.js";
import { donneurs } from "../helpers/fixtures.js";

const valide = { nom: "Ben Ali", prenom: "Ahmed", groupeSanguin: "A+" };

describe("GET /api/donneurs", () => {
    it("retourne la liste en JSON (200)", async () => {
        repo.findAll.mockResolvedValue(donneurs);
        const res = await request(app).get("/api/donneurs");
        expect(res.status).toBe(200);
        expect(res.headers["content-type"]).toMatch(/application\/json/);
        expect(res.body).toEqual(donneurs);
    });

    it("filtre par groupe sanguin", async () => {
        repo.findAll.mockResolvedValue(donneurs);
        const res = await request(app).get("/api/donneurs?groupeSanguin=O%2B");
        expect(res.status).toBe(200);
        expect(res.body).toEqual([donneurs[1]]);
    });

    it("400 pour un groupe sanguin invalide", async () => {
        const res = await request(app).get("/api/donneurs?groupeSanguin=Z");
        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Données invalides");
    });
});

describe("GET /api/donneurs/:id", () => {
    it("200 pour un donneur existant", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        const res = await request(app).get("/api/donneurs/1");
        expect(res.status).toBe(200);
        expect(res.body).toEqual(donneurs[0]);
    });

    it("404 pour un donneur inexistant", async () => {
        repo.findById.mockResolvedValue(null);
        const res = await request(app).get("/api/donneurs/999999");
        expect(res.status).toBe(404);
        expect(res.body).toEqual({ message: "Donneur introuvable" });
    });

    it("400 pour un id non numérique", async () => {
        const res = await request(app).get("/api/donneurs/abc");
        expect(res.status).toBe(400);
    });
});

describe("POST /api/donneurs", () => {
    it("201 et retourne le donneur créé", async () => {
        repo.create.mockResolvedValue({ id: 10, ...valide });
        const res = await request(app).post("/api/donneurs").send(valide);
        expect(res.status).toBe(201);
        expect(res.body).toEqual({ id: 10, ...valide });
        expect(repo.create).toHaveBeenCalledWith(valide);
    });

    it("400 avec le détail des erreurs Zod", async () => {
        const res = await request(app).post("/api/donneurs").send({ nom: "", prenom: "A", groupeSanguin: "Z" });
        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty("message");
        expect(res.body.errors.map(e => e.field)).toEqual(
            expect.arrayContaining(["nom", "prenom", "groupeSanguin"])
        );
        expect(repo.create).not.toHaveBeenCalled();
    });
});

describe("PUT / PATCH /api/donneurs/:id", () => {
    it("PUT remplace un donneur (200)", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        repo.update.mockResolvedValue({ id: 1, ...valide });
        const res = await request(app).put("/api/donneurs/1").send(valide);
        expect(res.status).toBe(200);
    });

    it("PUT 400 si un champ manque", async () => {
        const res = await request(app).put("/api/donneurs/1").send({ nom: "Ben Ali" });
        expect(res.status).toBe(400);
    });

    it("PATCH modifie partiellement (200)", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        repo.update.mockResolvedValue({ ...donneurs[0], nom: "Trabelsi" });
        const res = await request(app).patch("/api/donneurs/1").send({ nom: "Trabelsi" });
        expect(res.status).toBe(200);
        expect(repo.update).toHaveBeenCalledWith(1, { nom: "Trabelsi" });
    });

    it("PATCH 400 avec un corps vide", async () => {
        const res = await request(app).patch("/api/donneurs/1").send({});
        expect(res.status).toBe(400);
    });

    it("PATCH 404 si le donneur n'existe pas", async () => {
        repo.findById.mockResolvedValue(null);
        const res = await request(app).patch("/api/donneurs/99").send({ nom: "Trabelsi" });
        expect(res.status).toBe(404);
    });
});

describe("DELETE /api/donneurs/:id", () => {
    it("204 sans contenu", async () => {
        repo.findById.mockResolvedValue(donneurs[0]);
        const res = await request(app).delete("/api/donneurs/1");
        expect(res.status).toBe(204);
        expect(res.body).toEqual({});
    });

    it("404 si inexistant", async () => {
        repo.findById.mockResolvedValue(null);
        const res = await request(app).delete("/api/donneurs/99");
        expect(res.status).toBe(404);
    });
});
