import { z } from "zod";

const questionSchema = z.object({
  type: z.enum(["short", "mcq", "long"], {
    errorMap: () => ({ message: "Question type must be 'short', 'mcq', or 'long'" }),
  }),
  questionText: z
    .string()
    .min(1, "Question text is required")
    .max(500, "Question text must not exceed 500 characters"),
  options: z.array(z.string().min(1, "Option cannot be empty")).optional(),
});

export const createFormSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(200, "Title must not exceed 200 characters"),
  description: z
    .string()
    .max(1000, "Description must not exceed 1000 characters")
    .optional(),
  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required")
    .max(50, "Form cannot have more than 50 questions"),
});

export const updateFormSchema = createFormSchema.partial().required({ title: true });

