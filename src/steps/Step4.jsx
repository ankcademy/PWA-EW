import React from "react";

export default function Step4({ prevStep, formData }) {
  const handleSubmit = () => {
    alert("Registration Complete!\n\n" + JSON.stringify(formData, null, 2));
    // Here you can integrate with your backend API (PHP)
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Review Your Information</h2>
      <ul className="mb-6 space-y-2 text-gray-300">
        <li><strong>Full Name:</strong> {formData.fullName}</li>
        <li><strong>Email:</strong> {formData.email}</li>
        <li><strong>Phone:</strong> {formData.phone}</li>
      </ul>
      <div className="flex justify-between">
        <button
          onClick={prevStep}
          className="w-1/3 bg-gray-700 hover:bg-gray-600 transition rounded-md py-3 font-bold"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="w-1/3 bg-livguardRed hover:bg-red-700 transition rounded-md py-3 font-bold"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
