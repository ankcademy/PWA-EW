import React, { useState } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";

export default function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const updateFormData = (data) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-livguardBlack px-4">
      <div className="w-full max-w-md bg-[#121212] rounded-lg p-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-livguardRed text-center">
          Extend Warranty
        </h1>
        <div className="mb-6 text-center text-gray-400">
          Step {step} of 4
        </div>
        {step === 1 && (
          <Step1 nextStep={nextStep} formData={formData} updateFormData={updateFormData} />
        )}
        {step === 2 && (
          <Step2 nextStep={nextStep} prevStep={prevStep} formData={formData} updateFormData={updateFormData} />
        )}
        {step === 3 && (
          <Step3 nextStep={nextStep} prevStep={prevStep} formData={formData} updateFormData={updateFormData} />
        )}
        {step === 4 && (
          <Step4 prevStep={prevStep} formData={formData} />
        )}
      </div>
    </div>
  );
}
