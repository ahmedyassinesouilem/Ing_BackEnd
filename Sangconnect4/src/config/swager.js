import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.3",

        info: {
            title: "SangConnect API",
            version: "1.0.0",
            description: `
                API REST de gestion des dons de sang.

                Cette API permet de gérer les donneurs,
                les utilisateurs, les centres de collecte
                et les opérations liées aux dons de sang.
            `
        },

        servers: [
            {
                url: "http://localhost:3000",
                description: "Serveur de développement"
            }
        ],

        tags: [
            {
                name: "Donors",
                description: "Gestion des donneurs"
            },
            {
                name: "Authentication",
                description: "Authentification des utilisateurs"
            },
            {
                name: "Users",
                description: "Gestion des utilisateurs"
            }
        ]
    },

    apis: ["./src/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;