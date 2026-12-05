import path from "node:path";
import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const groupesSanguins = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const roles = ["ADMIN", "AGENT_CENTRE", "RESPONSABLE_STOCK"];

const options = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "SangConnect API",
            version: "1.0.0",
            description:
                "API REST de gestion des dons de sang.\n\n" +
                "Elle permet de gérer les donneurs et d'authentifier les utilisateurs (JWT).\n\n" +
                "**Authentification** : obtenez un token via `POST /api/auth/login`, " +
                "puis cliquez sur **Authorize** et collez-le (sans le préfixe `Bearer`)."
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Serveur de développement"
            }
        ],

        tags: [
            { name: "Donneurs", description: "Gestion des donneurs" },
            { name: "Authentication", description: "Inscription, connexion et profil de l'utilisateur connecté" }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Saisir le token JWT obtenu via POST /api/auth/login."
                }
            },

            schemas: {
                Donneur: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        nom: { type: "string", minLength: 2, example: "Ben Ali" },
                        prenom: { type: "string", minLength: 2, example: "Ahmed" },
                        groupeSanguin: { type: "string", enum: groupesSanguins, example: "A+" }
                    },
                    required: ["id", "nom", "prenom", "groupeSanguin"]
                },

                CreateDonneur: {
                    type: "object",
                    description: "Corps pour créer (POST) ou remplacer (PUT) un donneur. L'id est généré par le serveur.",
                    properties: {
                        nom: { type: "string", minLength: 2, example: "Ben Ali" },
                        prenom: { type: "string", minLength: 2, example: "Ahmed" },
                        groupeSanguin: { type: "string", enum: groupesSanguins, example: "A+" }
                    },
                    required: ["nom", "prenom", "groupeSanguin"]
                },

                UpdateDonneur: {
                    type: "object",
                    description: "Corps de modification partielle (PATCH) : au moins un champ est requis.",
                    minProperties: 1,
                    properties: {
                        nom: { type: "string", minLength: 2, example: "Trabelsi" },
                        prenom: { type: "string", minLength: 2, example: "Sami" },
                        groupeSanguin: { type: "string", enum: groupesSanguins, example: "O+" }
                    }
                },

                RegisterRequest: {
                    type: "object",
                    properties: {
                        nom: { type: "string", minLength: 2, example: "Admin SangConnect" },
                        email: { type: "string", format: "email", example: "admin@sangconnect.tn" },
                        password: { type: "string", format: "password", minLength: 8, example: "MotDePasseExemple" },
                        role: { type: "string", enum: roles, description: "Facultatif." }
                    },
                    required: ["nom", "email", "password"]
                },

                User: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        nom: { type: "string", example: "Admin SangConnect" },
                        email: { type: "string", format: "email", example: "admin@sangconnect.tn" },
                        role: { type: "string", enum: roles, example: "ADMIN" }
                    }
                },

                CurrentUser: {
                    type: "object",
                    description: "Contenu du token JWT décodé.",
                    properties: {
                        id: { type: "integer", example: 1 },
                        email: { type: "string", format: "email", example: "admin@sangconnect.tn" },
                        role: { type: "string", enum: roles, example: "ADMIN" }
                    }
                },

                LoginRequest: {
                    type: "object",
                    properties: {
                        email: { type: "string", format: "email", example: "admin@sangconnect.tn" },
                        password: { type: "string", format: "password", example: "MotDePasseExemple" }
                    },
                    required: ["email", "password"]
                },

                LoginResponse: {
                    type: "object",
                    properties: {
                        token: { type: "string", description: "Token JWT à envoyer dans l'en-tête Authorization: Bearer <token>." },
                        user: { $ref: "#/components/schemas/User" }
                    }
                },

                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: { type: "string", example: "Email ou mot de passe incorrect" }
                    },
                    required: ["message"]
                },

                ValidationErrorResponse: {
                    type: "object",
                    properties: {
                        message: { type: "string", example: "Données invalides" },
                        errors: {
                            type: "array",
                            items: {
                                type: "object",
                                properties: {
                                    field: { type: "string", example: "groupeSanguin" },
                                    message: { type: "string", example: "Groupe sanguin invalide" }
                                }
                            }
                        }
                    },
                    required: ["message", "errors"]
                }
            },

            parameters: {
                DonneurId: {
                    name: "id",
                    in: "path",
                    required: true,
                    description: "Identifiant du donneur (entier positif).",
                    schema: { type: "integer", minimum: 1 },
                    example: 1
                }
            },

            responses: {
                ValidationError: {
                    description: "Données invalides (validation Zod).",
                    content: { "application/json": { schema: { $ref: "#/components/schemas/ValidationErrorResponse" } } }
                },
                Unauthorized: {
                    description: "Authentification requise, token invalide ou expiré.",
                    content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } }
                },
                ServerError: {
                    description: "Erreur interne du serveur.",
                    content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } }
                }
            }
        }
    },

    // Chemin absolu : indépendant du répertoire de lancement
    apis: [path.join(__dirname, "../routes/*.js")]
};

export default swaggerJsdoc(options);
