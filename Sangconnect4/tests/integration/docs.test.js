import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../../src/app.js";

describe("Documentation Swagger", () => {
    it("GET /api-docs.json expose la spécification OpenAPI", async () => {
        const res = await request(app).get("/api-docs.json");
        expect(res.status).toBe(200);
        expect(res.body.openapi).toBe("3.0.3");
        expect(Object.keys(res.body.paths)).toEqual(
            expect.arrayContaining(["/api/donneurs", "/api/donneurs/{id}", "/api/auth/login", "/api/auth/me"])
        );
    });

    it("la racine répond sans ouvrir de port", async () => {
        const res = await request(app).get("/");
        expect(res.status).toBe(200);
    });
});
