import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, "Question type is required"],
      enum: {
        values: ["short", "mcq", "long"],
        message: "Question type must be 'short', 'mcq', or 'long'",
      },
    },
    questionText: {
      type: String,
      required: [true, "Question text is required"],
      maxlength: [500, "Question text must not exceed 500 characters"],
    },
    options: {
      type: [String],
      validate: {
        validator: function (options) {
          if (this.type === "mcq") {
            return options && options.length >= 2;
          }
          return true;
        },
        message: "MCQ questions must have at least 2 options",
      },
    },
  },
  { _id: false }
);

const formSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    questions: {
      type: [questionSchema],
      default: [],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const Form = mongoose.model("Form", formSchema);