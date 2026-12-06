import argon2 from "argon2";

export function hashPassword(password) {
    return argon2.hash(password);
}

// Ordre des arguments : (hash, motDePasseEnClair), comme dans auth.service.js
export async function verifyPassword(hash, password) {
    try {
        return await argon2.verify(hash, password);
    } catch {
        return false;
    }
}
