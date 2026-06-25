import express from "express";
import connectDB from "../database/config.js";
import mascotasRouter from "../routes/mascotas.route.js";
import matchesRouter from "../routes/matches.route.js";
import cors from "cors";
// import { getMascotas } from "../controllers/mascotas.controller.js";
// import { addMatch, getMatches } from "../controllers/matches.controller.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded());

// app.get("/api/mascotas", getMascotas);

// app.get("/api/matches", getMatches);

// app.post("/api/matches", addMatch);

app.use("/api/mascotas", mascotasRouter);
app.use("/api/matches", matchesRouter);

connectDB().then(() => {
  console.log("✅ Base de datos online");
  app.listen(3000, () => console.log("Server ready on port 3000."));
});

export default app;
