import { z } from "zod";

export const submissionSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.enum(["Volunteer", "Partnership", "Donation", "Mentorship", "Media", "Other"], {
    required_error: "Please select a subject",
  }),
  message: z.string().min(10, "Message must be at least 10 characters").max(500, "Message must be less than 500 characters"),
  consent: z.boolean().refine((val) => val === true, "You must agree to the privacy policy"),
});

export type SubmissionFormData = z.infer<typeof submissionSchema>;
