import { Form } from "../models/Form.js";

const createForm = async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    const form = await Form.create({
      title,
      description,
      questions,
      createdBy: req.user?.id || req.body.createdBy,
    });

    return res.status(201).json({
      success: true,
      message: "Form created successfully",
      data: form,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ success: false, message: "Validation failed", errors: messages });
    }
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

const getAllForms = async (req, res) => {
  try {
    const forms = await Form.find().populate("createdBy", "username email");
    return res.status(200).json({ success: true, data: forms });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id).populate("createdBy", "username email");
    if (!form) {
      return res.status(404).json({ success: false, message: "Form not found" });
    }
    return res.status(200).json({ success: true, data: form });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

const updateForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("createdBy", "username email");

    if (!form) {
      return res.status(404).json({ success: false, message: "Form not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Form updated successfully",
      data: form,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ success: false, message: "Validation failed", errors: messages });
    }
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

const deleteForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id);
    if (!form) {
      return res.status(404).json({ success: false, message: "Form not found" });
    }
    return res.status(200).json({ success: true, message: "Form deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export { createForm, getAllForms, getFormById, updateForm, deleteForm };