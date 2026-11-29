import "dotenv/config";
import cors from "cors";
import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
const port = process.env.PORT || 3001;
const users = [];

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/users", (_req, res) => {
  res.json(users);
});

app.post("/api/users", (req, res) => {
  const { name, age } = req.body ?? {};
  const normalizedName = typeof name === "string" ? name.trim() : "";
  if (!normalizedName) {
    return res.status(400).json({ error: "Name is required." });
  }

  if (typeof age !== "number" || !Number.isInteger(age) || age < 0) {
    return res.status(400).json({ error: "Age must be a non-negative whole number." });
  }

  const user = { id: randomUUID(), name: normalizedName, age };
  users.push(user);
  return res.status(201).json(user);
});

app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex((user) => user.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "User not found." });
  }

  const [deletedUser] = users.splice(index, 1);
  return res.json(deletedUser);
});

app.listen(port, () => {
  console.log(`User API listening on http://localhost:${port}`);
});
