import React from "react";
import { useForm } from "react-hook-form";

export default function Step2({ nextStep, prevStep, formData, updateFormData }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { email: formData.email, phone: formData.phone }
  });

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className="block mb-2 font-semibold" htmlFor="email">
        Email
      </label>
      <input
        {...register("email", {
          required: "Email is required",
          pattern: {
            value:
              /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
            message: "Invalid email address"
          }
        })}
        id="email"
        type="email"
        placeholder="Enter your email"
        className={`w-full p-3 rounded-md border ${
          errors.email ? "border-red-600" : "border-gray-700"
        } bg-[#1e1e1e] text-white`}
      />
      {errors.email && (
        <p className="text-red-600 mt-1 text-sm">{errors.email.message}</p>
      )}

      <label className="block mt-4 mb-2 font-semibold" htmlFor="phone">
        Phone
      </label>
      <input
        {...register("phone", {
          required: "Phone number is required",
          pattern: {
            value: /^[0-9+\-() ]+$/,
            message: "Invalid phone number"
          }
        })}
        id="phone"
        type="tel"
        placeholder="Enter your phone number"
        className={`w-full p-3 rounded-md border ${
          errors.phone ? "border-red-600" : "border-gray-700"
        } bg-[#1e1e1e] text-white`}
      />
      {errors.phone && (
        <p className="text-red-600 mt-1 text-sm">{errors.phone.message}</p>
      )}

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          className="w-1/3 bg-gray-700 hover:bg-gray-600 transition rounded-md py-3 font-bold"
        >
          Back
        </button>
        <button
          type="submit"
          className="w-1/3 bg-livguardRed hover:bg-red-700 transition rounded-md py-3 font-bold"
        >
          Next
        </button>
      </div>
    </form>
  );
}
