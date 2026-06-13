"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submissionSchema, SubmissionFormData } from "@/lib/validations";
import { useToast } from "@/components/Toast";
import confetti from "canvas-confetti";

const subjects = ["Volunteer", "Partnership", "Donation", "Mentorship", "Media", "Other"];

export default function ContactForm() {
  const { showToast, ToastComponent } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SubmissionFormData>({
    resolver: zodResolver(submissionSchema),
  });

  const watchedFields = watch();

  useState(() => {
    const requiredFields = ["name", "email", "subject", "message", "consent"];
    const filledFields = requiredFields.filter(
      (field) => watchedFields[field as keyof SubmissionFormData]
    ).length;
    setProgress((filledFields / requiredFields.length) * 100);
  });

  const onSubmit = async (data: SubmissionFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        showToast("We got your message — talk soon.", "success");
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } else {
        showToast("Something went wrong on our end. Try once more?", "error");
      }
    } catch (error) {
      showToast("Something went wrong on our end. Try once more?", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {ToastComponent}
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
          Get in Touch
        </h2>
        <p className="text-gray-600 mb-6">
          We'd love to hear from you. Fill out the form below and we'll get back to you soon.
        </p>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Form Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-600 to-coral-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="relative">
            <input
              {...register("name")}
              type="text"
              placeholder=" "
              className="input-field peer"
            />
            <label className="floating-label">Full Name *</label>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="relative">
            <input
              {...register("email")}
              type="email"
              placeholder=" "
              className="input-field peer"
            />
            <label className="floating-label">Email *</label>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div className="relative">
            <input
              {...register("phone")}
              type="tel"
              placeholder=" "
              className="input-field peer"
            />
            <label className="floating-label">Phone (Optional)</label>
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div className="relative">
            <select
              {...register("subject")}
              className="input-field peer appearance-none cursor-pointer"
            >
              <option value="">Select a subject</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            <label className="floating-label">Subject *</label>
            <svg
              className="absolute right-4 top-3.5 w-5 h-5 text-gray-500 pointer-events-none"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
            {errors.subject && (
              <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
            )}
          </div>

          <div className="relative">
            <textarea
              {...register("message")}
              rows={5}
              placeholder=" "
              className="input-field peer resize-none"
              maxLength={500}
            />
            <label className="floating-label">Message *</label>
            <div className="flex justify-between items-center mt-1">
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message.message}</p>
              )}
              <p className="text-gray-500 text-sm ml-auto">
                {watchedFields.message?.length || 0}/500
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <input
              {...register("consent")}
              type="checkbox"
              className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
            />
            <label className="text-sm text-gray-600">
              I agree to the privacy policy and consent to having my data collected and stored.
            </label>
          </div>
          {errors.consent && (
            <p className="text-red-500 text-sm">{errors.consent.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? "Submitting..." : "Submit Form"}
          </button>
        </form>
      </div>
    </>
  );
}
