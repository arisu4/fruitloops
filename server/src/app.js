
import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
// import roomRoutes from "./routes/roomRoutes.js";
// import gameRoutes from "./routes/gameRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "FruitParty API is running",
  });
});

app.use("/api/auth", authRoutes);
// app.use("/api/rooms", roomRoutes);
// app.use("/api/game", gameRoutes);

export default app;
