import express from "express";
import { validateCreateForm, validateUpdateForm } from "../middlewares/validate.js";
import { createForm, getAllForms, getFormById, updateForm, deleteForm } from "../controllers/formControllers.js";

const router = express.Router();

router.post("/", validateCreateForm, createForm);
router.get("/", getAllForms);
router.get("/:id", getFormById);
router.put("/:id", validateUpdateForm, updateForm);
router.delete("/:id", deleteForm);

export default router;