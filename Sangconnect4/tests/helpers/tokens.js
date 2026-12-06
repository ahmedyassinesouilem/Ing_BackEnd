import jwt from "jsonwebtoken";

// Même payload que src/utils/jwt.js : { id, email, role }
export function generateToken(user = {}) {
    return jwt.sign(
        {
            id: user.id ?? 1,
            email: user.email ?? "test@sangconnect.tn",
            role: user.role ?? "ADMIN"
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
}
