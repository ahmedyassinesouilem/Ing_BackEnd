import { describe, it, expect, vi } from "vitest";
import { authenticate } from "../../src/middlewares/auth.js";
import { authorize } from "../../src/middlewares/authorize.js";
import { generateToken } from "../helpers/tokens.js";

const run = headers => {
    const req = { headers };
    const next = vi.fn();
    authenticate(req, {}, next);
    return { req, next };
};

describe("authenticate", () => {
    it("401 sans en-tête Authorization", () => {
        expect(run({}).next.mock.calls[0][0].statusCode).toBe(401);
    });
    it("401 si le format n'est pas Bearer", () => {
        expect(run({ authorization: "Basic abc" }).next.mock.calls[0][0].statusCode).toBe(401);
    });
    it("401 pour un token invalide", () => {
        expect(run({ authorization: "Bearer faux" }).next.mock.calls[0][0].statusCode).toBe(401);
    });
    it("renseigne req.user avec un token valide", () => {
        const { req, next } = run({ authorization: `Bearer ${generateToken({ id: 5, role: "ADMIN" })}` });
        expect(next).toHaveBeenCalledWith();
        expect(req.user).toMatchObject({ id: 5, role: "ADMIN" });
    });
});

describe("authorize", () => {
    const res = () => ({ status: vi.fn().mockReturnThis(), json: vi.fn() });

    it("laisse passer un rôle autorisé", () => {
        const next = vi.fn();
        authorize("ADMIN")({ user: { role: "ADMIN" } }, res(), next);
        expect(next).toHaveBeenCalled();
    });
    it("403 pour un rôle non autorisé", () => {
        const r = res(), next = vi.fn();
        authorize("ADMIN")({ user: { role: "AGENT_CENTRE" } }, r, next);
        expect(r.status).toHaveBeenCalledWith(403);
        expect(next).not.toHaveBeenCalled();
    });
    it("401 sans utilisateur", () => {
        const r = res();
        authorize("ADMIN")({}, r, vi.fn());
        expect(r.status).toHaveBeenCalledWith(401);
    });
});
