import { describe, it, expect } from "vitest";
import jwt from "jsonwebtoken";
import { hashPassword, verifyPassword } from "../../src/utils/password.js";
import { generateToken } from "../../src/utils/jwt.js";

describe("password", () => {
    it("hache puis vérifie un mot de passe", async () => {
        const hash = await hashPassword("MotDePasse123");
        expect(hash).not.toBe("MotDePasse123");
        expect(await verifyPassword(hash, "MotDePasse123")).toBe(true);
        expect(await verifyPassword(hash, "autre")).toBe(false);
    });
});

describe("generateToken", () => {
    it("signe un JWT contenant id, email et role", () => {
        const token = generateToken({ id: 3, email: "a@b.tn", role: "ADMIN", password: "secret" });
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        expect(payload).toMatchObject({ id: 3, email: "a@b.tn", role: "ADMIN" });
        expect(payload).not.toHaveProperty("password");
    });
});
