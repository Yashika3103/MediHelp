
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
    FaStethoscope, FaArrowRight, FaArrowLeft, FaCheckCircle, 
    FaExclamationTriangle, FaUserMd, FaHeartbeat, FaBrain, 
    FaBone, FaSpa, FaLock, FaCalendarCheck, FaHeart, FaRupeeSign, FaSuitcase 
} from 'react-icons/fa';


import DoctorGroupImage from '../assets/img_doc.avif'; 
import { symptomCategories, symptoms, triageRecommendations } from '../data/symptomData';
import { doctorData } from '../data/doctorData'; 

const iconMap = {
    FaUserMd, FaHeartbeat, FaBrain, FaBone, FaSpa, FaStethoscope, FaCheckCircle, FaExclamationTriangle
};


const HomePage = () => {
    // Triage Tool State
    const [step, setStep] = useState(1); // 1: Category, 2: Symptoms, 3: Recommendation
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [recommendation, setRecommendation] = useState(null);

    
    const getRecommendation = () => {
        
        for (const rec of triageRecommendations) {
            
            const matches = rec.symptoms.every(symptomId => selectedSymptoms.includes(symptomId));
            
            if (matches) {
                
                const specialist = doctorData.find(doc => doc.specialty === rec.specialty);
                setRecommendation({ ...rec, specialist });
                return;
            }
        }

        
        setRecommendation({
            recommendation: "Your symptoms require a general assessment. Please consult a General Practitioner.",
            action: 'Book Appointment',
            specialty: 'General Practice',
            specialist: doctorData.find(doc => doc.specialty === 'General Practice'),
        });
    };

    const handleSymptomSelect = (symptomId) => {
        setSelectedSymptoms(prev => 
            prev.includes(symptomId)
                ? prev.filter(id => id !== symptomId)
                : [...prev, symptomId]
        );
    };

    const handleNextStep = () => {
        if (step === 2 && selectedSymptoms.length === 0) {
            alert("Please select at least one symptom.");
            return;
        }
        if (step === 2) {
            getRecommendation();
        }
        setStep(prev => prev + 1);
    };
    
    const resetTriage = () => {
        setStep(1);
        setSelectedCategory(null);
        setSelectedSymptoms([]);
        setRecommendation(null);
    };

    
    const Step1_Category = () => (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Added check for symptomCategories existence to prevent crashes */}
            {symptomCategories && symptomCategories.map(cat => {
                const Icon = iconMap[cat.icon] || FaStethoscope;
                return (
                    <button
                        key={cat.id}
                        onClick={() => { setSelectedCategory(cat.id); setStep(2); }}
                        className="
                            bg-white p-6 rounded-xl shadow-lg border-2 border-gray-100 
                            transition duration-300 transform 
                            hover:scale-105 hover:border-teal-primary hover:bg-teal-50 
                            text-center group
                        "
                    >
                        {/* Icon with Hover Effect */}
                        <div className="w-12 h-12 mx-auto mb-3 bg-teal-100 rounded-full flex items-center justify-center 
                                        group-hover:bg-teal-primary transition duration-300">
                            <Icon className="w-6 h-6 text-teal-primary group-hover:text-white" />
                        </div>
                        
                        <span className="font-bold text-gray-800 text-base">{cat.name}</span>
                        <span className="block text-xs text-gray-500 mt-1">Select Symptoms</span>
                    </button>
                );
            })}
        </div>
    );

    
    const Step2_Symptoms = () => {
        const categoryName = symptomCategories.find(cat => cat.id === selectedCategory)?.name || 'Symptom Area';
        
        return (
            <>
                <button 
                    onClick={() => { resetTriage(); setStep(1); }} 
                    className="flex items-center text-gray-600 hover:text-teal-primary mb-6 transition duration-150"
                >
                    <FaArrowLeft className="mr-2 w-4 h-4" /> Back to Categories
                </button>

                <h3 className="text-2xl font-bold text-gray-800 mb-6">Symptoms in {categoryName}</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                    {symptoms[selectedCategory]?.map(symptom => { 
                        const isSelected = selectedSymptoms.includes(symptom.id);
                        const isUrgent = symptom.severity === 'Urgent';
                        return (
                            <button
                                key={symptom.id}
                                onClick={() => handleSymptomSelect(symptom.id)}
                                className={`p-4 rounded-lg border-2 text-left transition duration-200 shadow-sm ${
                                    isSelected
                                        ? 'bg-teal-primary text-white border-teal-primary shadow-lg'
                                        : isUrgent
                                        ? 'bg-red-50 border-red-400 text-red-700 hover:bg-red-100'
                                        : 'bg-white border-gray-200 text-gray-800 hover:border-teal-primary'
                                }`}
                            >
                                <span className="font-medium block">{symptom.name}</span>
                                <span className={`text-xs mt-1 font-semibold ${isSelected ? 'text-teal-200' : isUrgent ? 'text-red-500' : 'text-gray-500'}`}>
                                    Severity: {symptom.severity}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleNextStep}
                        disabled={selectedSymptoms.length === 0}
                        className={`py-3 px-6 rounded-lg font-semibold text-white transition duration-300 flex items-center ${
                            selectedSymptoms.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                    >
                        Get Recommendation <FaArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </>
        );
    };

    
    const Step3_Recommendation = () => {
        const Icon = recommendation?.action === 'Emergency' ? FaExclamationTriangle : FaCheckCircle;
        const buttonClass = recommendation?.action === 'Emergency' ? 'bg-red-500 hover:bg-red-600' : 'bg-teal-primary hover:bg-teal-600';
        
        return (
            <div className="text-center py-10">
                <Icon className={`w-12 h-12 mx-auto mb-6 ${recommendation?.action === 'Emergency' ? 'text-red-500' : 'text-green-500'}`} />
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {recommendation?.action === 'Emergency' ? 'URGENT MEDICAL ATTENTION' : 'Our Recommendation'}
                </h3>
                
                <div className="bg-gray-50 p-6 rounded-lg mb-8 border border-gray-200">
                    <p className="text-xl font-medium text-gray-800 leading-relaxed">{recommendation?.recommendation}</p>
                </div>
                
                {recommendation?.specialist && (
                    <div className="max-w-md mx-auto bg-white p-5 rounded-xl shadow-lg border-l-4 border-blue-400 mb-8">
                        <p className="font-semibold text-blue-700">Suggested Specialist:</p>
                        <p className="text-xl font-bold text-gray-900">{recommendation.specialist.name}</p>
                        <p className="text-sm text-gray-600">{recommendation.specialist.specialty} | {recommendation.specialist.location}</p>
                    </div>
                )}

                <div className="flex justify-center space-x-4">
                    <button
                        onClick={resetTriage}
                        className="py-3 px-6 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition duration-300"
                    >
                        Start New Triage
                    </button>
                    
                    {recommendation?.action === 'Book Appointment' && (
                        <Link
                            to="/appointment"
                            state={{ selectedDoctor: recommendation.specialist }}
                            className={`py-3 px-6 rounded-lg font-semibold text-white transition duration-300 ${buttonClass}`}
                        >
                            Book with {recommendation.specialty}
                        </Link>
                    )}
                </div>
            </div>
        );
    };
    

    const renderTriageTool = () => {
        switch (step) {
            case 1:
                return <Step1_Category />;
            case 2:
                
                if (!selectedCategory) return <Step1_Category />;
                return <Step2_Symptoms />;
            case 3:
                return <Step3_Recommendation />;
            default:
                return <Step1_Category />;
        }
    };


    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
        
            <div className="flex flex-col lg:flex-row items-center justify-between pt-10 pb-16">
                <div className="lg:w-1/2 text-center lg:text-left">
                    <p className="text-xl font-semibold text-pink-500 mb-3 flex items-center justify-center lg:justify-start">
                        <FaHeart className="w-5 h-5 mr-2" /> Health comes first
                    </p>
                    <h1 className="text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                        Find your Doctor and make an Appointments
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-lg">
                        Talk to online doctors and get medical advice, online prescriptions, refills and medical notes within minutes. On-demand healthcare services at your fingertips.
                    </p>
                    
                    <Link to="/appointment" className="inline-block py-3 px-8 bg-blue-600 text-white text-lg font-semibold rounded-lg shadow-xl hover:bg-blue-700 transition duration-300">
                        Book Appointment
                    </Link>

                    {/* Stats Section */}
                    <div className="flex justify-center lg:justify-start space-x-8 mt-10">
                        <div className="text-center">
                            <p className="text-4xl font-extrabold text-blue-600">145k+</p>
                            <p className="text-sm text-gray-500">Receive Patients</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-extrabold text-blue-600">50+</p>
                            <p className="text-sm text-gray-500">Expert Doctors</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-extrabold text-blue-600">10+</p>
                            <p className="text-sm text-gray-500">Years of Experience</p>
                        </div>
                    </div>
                </div>

                {/* Doctor Image */}
                <div className="lg:w-1/2 mt-10 lg:mt-0 flex justify-center">
                    {/* Fallback check on DoctorGroupImage to prevent render crash if image fails */}
                    {DoctorGroupImage ? (
                        <img 
                            src={DoctorGroupImage} 
                            alt="A group of confident Indian doctors ready to consult"
                            className="rounded-xl shadow-2xl max-h-[450px] w-full object-cover" 
                        />
                    ) : (
                    
                        <div className="w-full max-h-[450px] bg-gray-200 flex items-center justify-center text-gray-500 rounded-xl shadow-2xl">
                            Image Placeholder
                        </div>
                    )}
                </div>
            </div>
        


            
            <div className="mb-12 mt-16 pt-8 border-t border-gray-200">
                <div className="text-center mb-8">
                    <FaStethoscope className="w-10 h-10 text-teal-primary mx-auto mb-3" />
                    <h2 className="text-4xl font-bold text-gray-900">Symptom Checker</h2>
                    <p className="text-lg text-gray-600">Quickly determine the right type of care you need.</p>
                </div>
                
                <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
                    {renderTriageTool()}
                </div>
            </div>
        


            
            <div className="mt-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Why Choose MediHelp?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                    <Link to="/specialists" className="block bg-white p-6 rounded-xl shadow-lg border-b-4 border-blue-400 hover:shadow-xl transition duration-300">
                        <FaUserMd className="w-8 h-8 text-blue-500 mb-3" />
                        <h3 className="text-xl font-semibold text-gray-900">Specialist Directory</h3>
                        <p className="text-gray-600 text-sm mt-1">Access top doctors across all Indian cities.</p>
                    </Link>
                    {/* Instant Booking */}
                    <Link to="/appointment" className="block bg-white p-6 rounded-xl shadow-lg border-b-4 border-green-400 hover:shadow-xl transition duration-300">
                        <FaCalendarCheck className="w-8 h-8 text-green-500 mb-3" />
                        <h3 className="text-xl font-semibold text-gray-900">Instant Booking</h3>
                        <p className="text-gray-600 text-sm mt-1">Book and manage your appointments online.</p>
                    </Link>
                    {/* Secure Profile */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border-b-4 border-purple-400">
                        <FaLock className="w-8 h-8 text-purple-500 mb-3" />
                        <h3 className="text-xl font-semibold text-gray-900">Secure Profile</h3>
                        <p className="text-gray-600 text-sm mt-1">Manage health records and payments safely.</p>
                    </div>
                </div>
            </div>
            

        </div>
    );
};

export default HomePage;