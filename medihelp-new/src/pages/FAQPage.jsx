
import React, { useState } from 'react';
import { FaQuestionCircle, FaChevronDown, FaChevronUp, FaRupeeSign, FaCalendarCheck } from 'react-icons/fa';

import { Link } from 'react-router-dom';


const faqData = [
    {
        q: "How does the Symptom Checker tool work?",
        a: "The Symptom Checker is an informational tool. It asks you to select a body system and specific symptoms, then uses pre-defined rules based on common medical knowledge to suggest the most appropriate specialist (e.g., Cardiologist, Gastroenterologist) or care level (e.g., General Practice, Emergency). It is NOT a diagnostic tool and should not replace a consultation with a doctor.",
    },
    {
        q: "What is the typical doctor consultation fee?",
        a: (
            <p>
                Fees generally range from <FaRupeeSign className="inline w-3 h-3" />800 to <FaRupeeSign className="inline w-3 h-3" />1500, depending on the specialist's experience and location (e.g., Pune, Mumbai, Delhi). The exact fee is clearly listed on the specialist's profile card before you book.
            </p>
        ),
    },
    {
        q: "How can I cancel or reschedule an appointment?",
        a: "You can cancel or reschedule any upcoming appointment through your My Profile page. Please note that cancellations must typically be made at least 24 hours in advance to be eligible for a refund, subject to the individual clinic's policy.",
    },
    {
        q: "Is my personal health information (PHI) secure?",
        a: "Yes. We adhere to high data security standards, including end-to-end encryption (SSL) for all data transfers. Your PHI is stored in secured data centers located within India, as detailed in our Privacy Policy.",
    },
    {
        q: "Do I need to register to use the Symptom Checker?",
        a: "No, the Symptom Checker is a public tool and can be used without logging in. However, to book an appointment or save your health records, you must register a free account.",
    },
];


const AccordionItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    const Icon = isOpen ? FaChevronUp : FaChevronDown;

    return (
        <div className="border-b border-gray-200">
            <button
                className="flex justify-between items-center w-full py-4 text-left font-semibold text-gray-800 hover:text-teal-primary transition duration-200"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{question}</span>
                <Icon className="w-4 h-4 text-teal-primary" />
            </button>
            {isOpen && (
                <div className="py-3 px-4 bg-gray-50 border-l-4 border-teal-primary text-gray-700 leading-relaxed mb-4 rounded-md">
                    {answer}
                </div>
            )}
        </div>
    );
};


const FAQPage = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg">
            <header className="text-center mb-10">
                <FaQuestionCircle className="w-12 h-12 text-teal-primary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-gray-900">
                    Frequently Asked Questions
                </h1>
                <p className="text-gray-600 mt-2">
                    Everything you need to know about MediHelp.
                </p>
            </header>

            <div className="bg-white p-8 rounded-xl shadow-2xl">
                <div className="divide-y divide-gray-100">
                    {faqData.map((item, index) => (
                        <AccordionItem key={index} question={item.q} answer={item.a} />
                    ))}
                </div>
            </div>

            <div className="mt-10 text-center p-6 bg-teal-50 rounded-xl border border-teal-200">
                <h3 className="text-xl font-bold text-teal-primary mb-3">Still need help?</h3>
                <p className="text-gray-700">
                    If your question is not listed here, please contact our support team directly.
                </p>
                <Link to="/" className="inline-flex items-center mt-4 py-2 px-5 bg-teal-primary text-white font-semibold rounded-lg hover:bg-teal-600 transition duration-200">
                    <FaCalendarCheck className='mr-2' /> Contact Support
                </Link>
            </div>
        </div>
    );
};

export default FAQPage;