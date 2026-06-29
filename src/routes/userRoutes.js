import express from "express";
import { validateRegister, validateLogin } from "../middlewares/validate.js";
import { createUser, getUserById, deleteUser } from "../controllers/userControllers.js";

const router = express.Router();

router.post("/register", validateRegister, createUser);
router.post("/login", validateLogin, createUser);
router.get("/:id", getUserById);
router.delete("/:id", deleteUser);

export default router;