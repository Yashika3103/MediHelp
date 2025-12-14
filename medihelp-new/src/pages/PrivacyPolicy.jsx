
import React from 'react';
import { FaShieldAlt, FaFileContract, FaLock, FaUserShield } from 'react-icons/fa';

const PrivacyPolicy = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg">
            <header className="text-center mb-10">
                <FaUserShield className="w-12 h-12 text-teal-primary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-gray-900">
                    MediHelp Privacy Policy
                </h1>
                <p className="text-gray-500 mt-2">
                    Last Updated: December 14, 2025
                </p>
            </header>

            <div className="bg-white p-8 md:p-12 rounded-xl shadow-2xl space-y-8">

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaShieldAlt className="mr-3" /> 1. Our Commitment to Privacy
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        At MediHelp, the privacy and security of your personal and health information (referred to as "Protected Health Information" or PHI) are paramount. This policy details how we collect, use, and protect your data in compliance with Indian regulations and global best practices. By using MediHelp, you agree to the practices outlined here.
                    </p>
                </section>

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaFileContract className="mr-3" /> 2. Information We Collect
                    </h2>
                    <p className="text-lg font-semibold text-gray-800 mt-4 mb-2">
                        A. Personal Identifiable Information (PII)
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                        <li>**Contact Information:** Name, address, phone number, and email.</li>
                        <li>**Account Details:** Username and password (stored securely and encrypted).</li>
                        <li>**Financial Information:** Payment details for appointment fees (processed by third-party gateways and not stored directly by us).</li>
                    </ul>

                    <p className="text-lg font-semibold text-gray-800 mt-4 mb-2">
                        B. Sensitive Personal Information (SPI/PHI)
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                        <li>**Health Records:** Details provided during appointments, prescriptions, and diagnostic reports.</li>
                        <li>**Symptom Data:** Information entered into the Symptom Checker tool.</li>
                        <li>**Biometric Data:** If facial recognition or other biometric features are used for future login (collected only with explicit consent).</li>
                    </ul>
                </section>

                <section className="border-b pb-6">
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaLock className="mr-3" /> 3. How We Use Your Information
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Your information is strictly used for the following purposes:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mt-3">
                        <li>**Service Delivery:** To schedule, confirm, and manage your appointments with specialists.</li>
                        <li>**Clinical Matching:** To provide accurate recommendations through the Symptom Triage Tool.</li>
                        <li>**Communication:** To send appointment reminders, status updates, and critical health alerts.</li>
                        <li>**Service Improvement:** To analyze usage patterns and improve the functionality and design of the MediHelp platform.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-teal-primary flex items-center mb-3">
                        <FaLock className="mr-3" /> 4. Data Security and Retention
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                        <li>We employ industry-standard **end-to-end encryption (SSL)** for all data transmission.</li>
                        <li>PHI data is stored in secured data centers located within India, adhering to local data residency requirements.</li>
                        <li>We retain your health data for the period necessary to comply with legal obligations and facilitate ongoing healthcare, typically **10 years** from the last service date.</li>
                    </ul>
                </section>
                
                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400 text-gray-700">
                    <h4 className="font-bold text-red-600">Important Note:</h4>
                    <p className="text-sm mt-1">
                        We do not sell your personal or health information to third parties under any circumstances.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default PrivacyPolicy;