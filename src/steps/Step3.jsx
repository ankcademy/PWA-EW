import React from "react";
import { useForm } from "react-hook-form";

export default function Step3({ nextStep, prevStep, formData, updateFormData }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: { password: formData.password, confirmPassword: formData.confirmPassword }
  });

  const password = watch("password", "");

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label className="block mb-2 font-semibold" htmlFor="password">
        Password
      </label>
      <input
        {...register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "Minimum length is 6 characters" }
        })}
        id="password"
        type="password"
        placeholder="Enter your password"
        className={`w-full p-3 rounded-md border ${
          errors.password ? "border-red-600" : "border-gray-700"
        } bg-[#1e1e1e] text-white`}
      />
      {errors.password && (
        <p className="text-red-600 mt-1 text-sm">{errors.password.message}</p>
      )}

      <label className="block mt-4 mb-2 font-semibold" htmlFor="confirmPassword">
        Confirm Password
      </label>
      <input
        {...register("confirmPassword", {
          required: "Please confirm password",
          validate: (value) => value === password || "Passwords do not match"
        })}
        id="confirmPassword"
        type="password"
        placeholder="Confirm your password"
        className={`w-full p-3 rounded-md border ${
          errors.confirmPassword ? "border-red-600" : "border-gray-700"
        } bg-[#1e1e1e] text-white`}
      />
      {errors.confirmPassword && (
        <p className="text-red-600 mt-1 text-sm">{errors.confirmPassword.message}</p>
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
