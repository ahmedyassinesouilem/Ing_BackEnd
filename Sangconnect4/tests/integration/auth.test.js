import { describe, it, expect, vi, beforeAll } from "vitest";
import request from "supertest";

vi.mock("../../src/repositories/user.repository.js", () => ({
    findByEmail: vi.fn(), findById: vi.fn(), create: vi.fn()
}));

import * as userRepo from "../../src/repositories/user.repository.js";
import app from "../../src/app.js";
import { hashPassword } from "../../src/utils/password.js";
import { generateToken } from "../helpers/tokens.js";

const PASSWORD = "MotDePasse123";
let user;

beforeAll(async () => {
    user = { id: 1, nom: "Admin", email: "admin@sangconnect.tn", role: "ADMIN", password: await hashPassword(PASSWORD) };
});

describe("POST /api/auth/register", () => {
    const body = { nom: "Admin", email: "admin@sangconnect.tn", password: PASSWORD, role: "ADMIN" };

    it("201 sans exposer le mot de passe", async () => {
        userRepo.findByEmail.mockResolvedValue(null);
        userRepo.create.mockImplementation(async d => ({ id: 1, ...d }));
        const res = await request(app).post("/api/auth/register").send(body);
        expect(res.status).toBe(201);
        expect(res.body).toEqual({ id: 1, nom: "Admin", email: body.email, role: "ADMIN" });
        // le mot de passe est haché avant l'enregistrement
        expect(userRepo.create.mock.calls[0][0].password).not.toBe(PASSWORD);
    });

    it("409 si l'email existe déjà", async () => {
        userRepo.findByEmail.mockResolvedValue(user);
        const res = await request(app).post("/api/auth/register").send(body);
        expect(res.status).toBe(409);
        expect(res.body.message).toMatch(/déjà utilisée/);
    });

    it("400 pour des données invalides", async () => {
        const res = await request(app).post("/api/auth/register").send({ nom: "A", email: "x", password: "1" });
        expect(res.status).toBe(400);
    });
});

describe("POST /api/auth/login", () => {
    it("200 avec un token et l'utilisateur", async () => {
        userRepo.findByEmail.mockResolvedValue(user);
        const res = await request(app).post("/api/auth/login").send({ email: user.email, password: PASSWORD });
        expect(res.status).toBe(200);
        expect(res.body.token).toEqual(expect.any(String));
        expect(res.body.user).toEqual({ id: 1, nom: "Admin", email: user.email, role: "ADMIN" });
        expect(res.body.user).not.toHaveProperty("password");
    });

    it("401 si le mot de passe est incorrect", async () => {
        userRepo.findByEmail.mockResolvedValue(user);
        const res = await request(app).post("/api/auth/login").send({ email: user.email, password: "mauvais" });
        expect(res.status).toBe(401);
    });

    it("401 si l'utilisateur n'existe pas (même message)", async () => {
        userRepo.findByEmail.mockResolvedValue(null);
        const res = await request(app).post("/api/auth/login").send({ email: "x@y.tn", password: "abc" });
        expect(res.status).toBe(401);
        expect(res.body.message).toBe("Email ou mot de passe incorrect");
    });

    it("400 pour un email invalide", async () => {
        const res = await request(app).post("/api/auth/login").send({ email: "nope", password: "abc" });
        expect(res.status).toBe(400);
    });
});

describe("GET /api/auth/me", () => {
    it("401 sans token", async () => {
        const res = await request(app).get("/api/auth/me");
        expect(res.status).toBe(401);
        expect(res.body.message).toBe("Token manquant");
    });

    it("401 avec un token invalide", async () => {
        const res = await request(app).get("/api/auth/me").set("Authorization", "Bearer faux-token");
        expect(res.status).toBe(401);
    });

    it("401 avec un token signé par un autre secret", async () => {
        const jwt = (await import("jsonwebtoken")).default;
        const forged = jwt.sign({ id: 1, role: "ADMIN" }, "autre-secret");
        const res = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${forged}`);
        expect(res.status).toBe(401);
    });

    it("200 avec un token valide", async () => {
        const token = generateToken({ id: 7, email: "agent@sangconnect.tn", role: "AGENT_CENTRE" });
        const res = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ id: 7, email: "agent@sangconnect.tn", role: "AGENT_CENTRE" });
    });

    it("fonctionne de bout en bout : login puis /me", async () => {
        userRepo.findByEmail.mockResolvedValue(user);
        const login = await request(app).post("/api/auth/login").send({ email: user.email, password: PASSWORD });
        const res = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${login.body.token}`);
        expect(res.status).toBe(200);
        expect(res.body.email).toBe(user.email);
    });
});
