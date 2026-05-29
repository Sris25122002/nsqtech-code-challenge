import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());

const usersPath = path.join(__dirname, "data", "users.json");
const recordsPath = path.join(__dirname, "data", "records.json");

const delayResponse = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

app.post("/api/login", (req, res) => {
  const { userId, password, role } = req.body;

  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  const user = users.find(
    (u: any) =>
      u.userId === userId &&
      u.password === password &&
      u.role === role
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const { password: userPassword, ...safeUser } = user;

  res.json({
    message: "Login successful",
    user: safeUser
  });
});

app.get("/api/records", async (req, res) => {
  const delay = Number(req.query.delay) || 1000;

  await delayResponse(delay);

  const records = JSON.parse(fs.readFileSync(recordsPath, "utf-8"));

  res.json(records);
});

app.get("/api/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  const safeUsers = users.map(({ password, ...rest }: any) => rest);

  res.json(safeUsers);
});

app.post("/api/users", (req, res) => {
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  const newUser = {
    id: users.length + 1,
    ...req.body
  };

  users.push(newUser);

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  res.json({
    message: "User added successfully",
    user: newUser
  });
});

app.delete("/api/users/:id", (req, res) => {
  let users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  users = users.filter((u: any) => u.id !== Number(req.params.id));

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  res.json({
    message: "User deleted successfully"
  });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});