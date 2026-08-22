const express = require("express");
const userModel = require("../models/user.model");
const ApiErrorHandler = require("../utils/apiErrorHandler");
const app = express();
const port = 8000;

app.use(express.json());

// Pegar usuários
app.get("/users", async (req, res) => {
  try {
    const users = await userModel.find();
    res.json(users).status(200);
  } catch (error) {
    ApiErrorHandler.onRequestError(res, error.message);
  }
});

// Pegar usuário por ID
app.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const users = await userModel.findById(id);
    res
      .json(users != null ? users : { message: `User with ID ${id} not found` })
      .status(200);
  } catch (error) {
    ApiErrorHandler.onRequestError(res, error.message);
  }
});

// Criar usuário
app.post("/users", async (req, res) => {
  try {
    const user = await userModel.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    ApiErrorHandler.onRequestError(res, error.message, 400);
  }
});

// Atualizar usuário por ID
app.patch("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;

    const user = await userModel.findByIdAndUpdate(id, body, {
      returnDocument: "after",
    });

    res.status(200).json(user);
  } catch (error) {
    ApiErrorHandler.onRequestError(res, error.message, 400);
  }
});

// Deletar usuário por ID
app.delete("/users/:id", async (req, res) => {
  try {
    console.log("OK");
    const { id } = req.params;

    const user = await userModel.findByIdAndDelete(id, req.body, {
      returnDocument: "after",
    });

    res.status(200).json({ message: `User deleted successfully.`, user });
  } catch (error) {
    ApiErrorHandler.onRequestError(res, error.message, 400);
  }
});

// Abrindo servidor
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
