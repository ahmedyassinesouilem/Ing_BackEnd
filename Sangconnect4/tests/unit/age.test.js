import { describe, it, expect } from "vitest";
import { isAdult } from "../../src/utils/age.js";

describe("Fonction isAdult", () => {
    it("retourne true pour 18 ans", () => expect(isAdult(18)).toBe(true));
    it("retourne true au-dessus de 18", () => expect(isAdult(25)).toBe(true));
    it("retourne false en dessous de 18", () => expect(isAdult(16)).toBe(false));
});
