
import React from 'react';
import { FaBook, FaClipboardCheck, FaExclamationTriangle } from 'react-icons/fa';

const TermsOfService = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg">
            <header className="text-center mb-10">
                <FaBook className="w-12 h-12 text-teal-primary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-gray-900">
                    Terms of Service
                </h1>
                <p className="text-gray-500 mt-2">
                    These terms govern your use of the MediHelp platform.
                </p>
            </header>

            <div className="bg-white p-8 md:p-12 rounded-xl shadow-2xl space-y-8">

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaClipboardCheck className="mr-3" /> 1. Acceptance of Terms
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        By accessing or using the MediHelp website and services, you agree to be bound by these Terms of Service ("Terms") and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using the service.
                    </p>
                </section>

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaExclamationTriangle className="mr-3" /> 2. Disclaimer on Medical Advice
                    </h2>
                    <p className="text-lg font-semibold text-red-600 mt-4 mb-2">
                        IMPORTANT: MediHelp is NOT a medical emergency service.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        The information provided on this platform, including the Symptom Checker tool, is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your doctor or other qualified health provider with any questions you may have regarding a medical condition. Do not delay seeking professional advice because of something you have read on MediHelp.
                    </p>
                </section>

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        3. Appointment Booking and Fees
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                        <li>**Fee Accuracy:** The consultation fees listed are indicative and subject to change by the specialist or clinic.</li>
                        <li>**Cancellation Policy:** Cancellations must be made at least 24 hours prior to the appointment time to be eligible for a refund, subject to the policy of the respective clinic or doctor.</li>
                        <li>**Payment:** All payments are processed securely by third-party payment gateways. MediHelp does not store your credit card or debit card details.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        4. User Responsibilities
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        As a user, you agree to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mt-3">
                        <li>Provide accurate and complete personal and medical information.</li>
                        <li>Maintain the confidentiality of your account password.</li>
                        <li>Use the platform only for lawful, non-commercial purposes.</li>
                    </ul>
                </section>
                
                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500 text-gray-700">
                    <h4 className="font-bold text-yellow-700">Contact for Questions:</h4>
                    <p className="text-sm mt-1">
                        If you have questions about these Terms, please contact us at support@medihelp.in.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default TermsOfService;