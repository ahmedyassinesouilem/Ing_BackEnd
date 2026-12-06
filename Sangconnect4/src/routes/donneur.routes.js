import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import {
    donneurSchema,
    updateDonneurSchema,
    idSchema,
    donneurQuerySchema
} from "../validators/donneur.validator.js";
import {
    getAll as getDonneurs, getById as getDonneurById, create as createDonneur, update as updateDonneur, remove as deleteDonneur
} from "../controllers/donneur.controller.js";

const router = Router();

/**
 * @openapi
 * /api/donneurs:
 *   get:
 *     summary: Lister les donneurs
 *     description: Retourne la liste des donneurs, éventuellement filtrée par groupe sanguin.
 *     tags: [Donneurs]
 *     parameters:
 *       - name: groupeSanguin
 *         in: query
 *         required: false
 *         description: Filtrer par groupe sanguin.
 *         schema:
 *           type: string
 *           enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *         example: A+
 *     responses:
 *       200:
 *         description: Liste des donneurs récupérée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Donneur'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get("/", validate(donneurQuerySchema, "query"), getDonneurs);
/**
 * @openapi
 * /api/donneurs/{id}:
 *   get:
 *     summary: Consulter un donneur
 *     description: Retourne le donneur correspondant à l'identifiant.
 *     tags: [Donneurs]
 *     parameters:
 *       - $ref: '#/components/parameters/DonneurId'
 *     responses:
 *       200:
 *         description: Donneur récupéré.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Donneur'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         description: Donneur introuvable.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.get("/:id", validate(idSchema, "params"), getDonneurById);
/**
 * @openapi
 * /api/donneurs:
 *   post:
 *     summary: Créer un donneur
 *     description: Enregistre un nouveau donneur dans SangConnect.
 *     tags: [Donneurs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateDonneur'
 *     responses:
 *       201:
 *         description: Donneur créé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Donneur'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.post("/", validate(donneurSchema, "body"), createDonneur);
/**
 * @openapi
 * /api/donneurs/{id}:
 *   put:
 *     summary: Remplacer un donneur
 *     description: Met à jour un donneur ; tous les champs (nom, prenom, groupeSanguin) sont requis.
 *     tags: [Donneurs]
 *     parameters:
 *       - $ref: '#/components/parameters/DonneurId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateDonneur'
 *     responses:
 *       200:
 *         description: Donneur mis à jour.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Donneur'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         description: Donneur introuvable.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.put("/:id", validate(idSchema, "params"), validate(donneurSchema, "body"), updateDonneur);
/**
 * @openapi
 * /api/donneurs/{id}:
 *   patch:
 *     summary: Modifier partiellement un donneur
 *     description: Met à jour un ou plusieurs champs du donneur (au moins un).
 *     tags: [Donneurs]
 *     parameters:
 *       - $ref: '#/components/parameters/DonneurId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateDonneur'
 *     responses:
 *       200:
 *         description: Donneur mis à jour.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Donneur'
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         description: Donneur introuvable.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.patch("/:id", validate(idSchema, "params"), validate(updateDonneurSchema, "body"), updateDonneur);
/**
 * @openapi
 * /api/donneurs/{id}:
 *   delete:
 *     summary: Supprimer un donneur
 *     tags: [Donneurs]
 *     parameters:
 *       - $ref: '#/components/parameters/DonneurId'
 *     responses:
 *       204:
 *         description: Donneur supprimé (aucun contenu).
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 *       404:
 *         description: Donneur introuvable.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         $ref: '#/components/responses/ServerError'
 */
router.delete("/:id", validate(idSchema, "params"), deleteDonneur);

export default router;