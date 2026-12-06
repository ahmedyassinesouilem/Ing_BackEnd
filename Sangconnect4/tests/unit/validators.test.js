import { describe, it, expect } from "vitest";
import {
    donneurSchema, updateDonneurSchema, idSchema, donneurQuerySchema
} from "../../src/validators/donneur.validator.js";
import { registerSchema, loginSchema } from "../../src/validators/auth.validator.js";

const valide = { nom: "Ben Ali", prenom: "Ahmed", groupeSanguin: "A+" };

describe("donneurSchema", () => {
    it("accepte un donneur valide", () => {
        expect(donneurSchema.safeParse(valide).success).toBe(true);
    });
    it("rejette un nom trop court", () => {
        expect(donneurSchema.safeParse({ ...valide, nom: "A" }).success).toBe(false);
    });
    it("rejette un groupe sanguin inconnu", () => {
        expect(donneurSchema.safeParse({ ...valide, groupeSanguin: "Z+" }).success).toBe(false);
    });
    it("rejette un champ manquant", () => {
        const { prenom, ...sans } = valide;
        expect(donneurSchema.safeParse(sans).success).toBe(false);
    });
});

describe("updateDonneurSchema", () => {
    it("accepte une modification partielle", () => {
        expect(updateDonneurSchema.safeParse({ nom: "Trabelsi" }).success).toBe(true);
    });
    it("rejette un objet vide", () => {
        expect(updateDonneurSchema.safeParse({}).success).toBe(false);
    });
});

describe("idSchema", () => {
    it("convertit '12' en nombre", () => {
        expect(idSchema.parse({ id: "12" })).toEqual({ id: 12 });
    });
    it.each(["abc", "0", "-3", "1.5"])("rejette %s", id => {
        expect(idSchema.safeParse({ id }).success).toBe(false);
    });
});

describe("donneurQuerySchema", () => {
    it("accepte l'absence de filtre", () => {
        expect(donneurQuerySchema.safeParse({}).success).toBe(true);
    });
    it("rejette un groupe invalide", () => {
        expect(donneurQuerySchema.safeParse({ groupeSanguin: "X" }).success).toBe(false);
    });
});

describe("registerSchema / loginSchema", () => {
    it("rejette un mot de passe de moins de 8 caractères", () => {
        expect(registerSchema.safeParse({ nom: "Admin", email: "a@b.tn", password: "court" }).success).toBe(false);
    });
    it("rejette un rôle inconnu", () => {
        expect(registerSchema.safeParse({ nom: "Admin", email: "a@b.tn", password: "12345678", role: "ROOT" }).success).toBe(false);
    });
    it("rejette un email invalide au login", () => {
        expect(loginSchema.safeParse({ email: "nope", password: "x" }).success).toBe(false);
    });
});
