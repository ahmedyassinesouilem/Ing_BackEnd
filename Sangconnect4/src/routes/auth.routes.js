import express from "express";

import {
    register,
    login,
    me
} from "../controllers/auth.controller.js";

import { validate } from "../middlewares/validate.js";

import {
    registerSchema,
    loginSchema
} from "../validators/auth.validator.js";

import { authenticate } from "../middlewares/auth.js";

const router = express.Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Créer un compte utilisateur
 *     description: Inscrit un nouvel utilisateur. Route publique.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: Compte créé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       409:
 *         description: Cette adresse email est déjà utilisée.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post(
    "/register",
    validate(registerSchema, "body"),
    register
);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Authentifier un utilisateur
 *     description: Vérifie l'email et le mot de passe et retourne un token JWT. Route publique.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Authentification réussie.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       401:
 *         description: Email ou mot de passe incorrect.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post(
    "/login",
    validate(loginSchema, "body"),
    login
);


/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Consulter son profil
 *     description: Retourne les informations de l'utilisateur identifié par le token JWT.
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil récupéré avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CurrentUser'
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 */
router.get(
    "/me",
    authenticate,
    me
);

export default router;