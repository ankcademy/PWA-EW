import React, { useState } from "react";
import { useForm } from "react-hook-form";

export default function MultiStepForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [step, setStep] = useState(1); // Step 1 = Form, Step 2 = Customer Details
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [customerData, setCustomerData] = useState(null);

  const onSubmit = async (data) => {
    setLoading(true);
    setApiError(null);

    try {
      // Simulate API call with static endpoint
      const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

      if (!response.ok) {
        throw new Error("Failed to fetch customer data.");
      }

      const json = await response.json();
      setCustomerData(json);
      setStep(2); // Move to step 2
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 text-white">
      {step === 1 && (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* First Dropdown */}
          <label className="block mb-2 font-semibold" htmlFor="searchType">
            Search Type
          </label>
          <select
            {...register("searchType", { required: "Search type is required" })}
            id="searchType"
            className={`w-full p-3 rounded-md border ${
              errors.searchType ? "border-red-600" : "border-gray-700"
            } bg-[#1e1e1e]`}
          >
            <option value="">Select Search Type</option>
            <option value="name">By Name</option>
            <option value="id">By ID</option>
          </select>
          {errors.searchType && (
            <p className="text-red-600 mt-1 text-sm">{errors.searchType.message}</p>
          )}

          {/* Second Dropdown */}
          <label className="block mt-4 mb-2 font-semibold" htmlFor="category">
            Category
          </label>
          <select
            {...register("category", { required: "Category is required" })}
            id="category"
            className={`w-full p-3 rounded-md border ${
              errors.category ? "border-red-600" : "border-gray-700"
            } bg-[#1e1e1e]`}
          >
            <option value="">Select Category</option>
            <option value="employee">Employee</option>
            <option value="customer">Customer</option>
          </select>
          {errors.category && (
            <p className="text-red-600 mt-1 text-sm">{errors.category.message}</p>
          )}

          {/* Textbox */}
          <label className="block mt-4 mb-2 font-semibold" htmlFor="fullName">
            Full Name
          </label>
          <input
            {...register("fullName", { required: "Full name is required" })}
            id="fullName"
            type="text"
            placeholder="Enter your full name"
            className={`w-full p-3 rounded-md border ${
              errors.fullName ? "border-red-600" : "border-gray-700"
            } bg-[#1e1e1e]`}
          />
          {errors.fullName && (
            <p className="text-red-600 mt-1 text-sm">{errors.fullName.message}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-livguardRed hover:bg-red-700 transition rounded-md py-3 font-bold"
          >
            {loading ? "Loading..." : "Next"}
          </button>

          {/* API Error */}
          {apiError && (
            <p className="text-red-600 mt-4 font-semibold">{apiError}</p>
          )}
        </form>
      )}

      {/* Step 2: Customer Details */}
      {step === 2 && customerData && (
        <div className="mt-6 bg-[#1e1e1e] p-6 rounded-md border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Customer Details</h2>
          <p><strong>Name:</strong> {customerData.name}</p>
          <p><strong>Email:</strong> {customerData.email}</p>
          <p><strong>Phone:</strong> {customerData.phone}</p>
          <p><strong>Company:</strong> {customerData.company?.name}</p>

          <button
            onClick={() => setStep(1)}
            className="mt-6 bg-gray-700 hover:bg-gray-600 transition rounded-md py-2 px-4"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
}
