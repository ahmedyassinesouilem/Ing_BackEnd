import express from "express";
import swaggerUi from "swagger-ui-express";

import donneurRoutes from "./routes/donneur.routes.js";
import authRoutes from "./routes/auth.routes.js";
import swaggerSpec from "./config/swagger.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Bienvenue dans l'API SangConnect"
    });
});

// Documentation Swagger UI + spécification brute
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/api-docs.json", (req, res) => res.json(swaggerSpec));

app.use("/api/donneurs", donneurRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Documentation : http://localhost:${PORT}/api-docs`);
});
