
import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
    FaUserMd, 
    FaCalendarAlt, 
    FaClock, 
    FaRupeeSign, 
    FaArrowRight, 
    FaArrowLeft, 
    FaCheckCircle, 
    FaEnvelope, 
    FaLock 
} from 'react-icons/fa';


const Step1_BookingDetails = ({ formData, setFormData, handleNext, navigate }) => {
    
    
    if (!formData.doctor) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-red-600 mb-4">No Doctor Selected</h2>
                <p className="text-xl text-gray-700">Please go back to the Specialists page to select a doctor.</p>
                <Link to="/specialists" className="mt-6 inline-block py-3 px-6 bg-teal-primary text-white font-semibold rounded-lg hover:bg-teal-600 transition duration-300">
                    Find a Specialist
                </Link>
            </div>
        );
    }
    
    
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">
                1. Confirm Specialist
            </h2>

            <div className="bg-blue-50 p-6 rounded-xl shadow-lg border-l-4 border-blue-400">
                <h3 className="text-xl font-bold text-blue-800 flex items-center mb-2">
                    <FaUserMd className="mr-3" /> Booking for: {formData.doctor.name}
                </h3>
                <p className="text-gray-700 ml-7">{formData.doctor.specialty} in {formData.doctor.location}</p>
                <p className='flex items-center text-lg font-semibold text-green-700 mt-2 ml-7'>
                    Consultation Fee: <FaRupeeSign className='w-4 h-4 ml-1 mr-1' />{formData.doctor.fee}
                </p>
            </div>
            
            <div className="flex justify-end pt-6 border-t mt-6">
                <button
                    onClick={handleNext}
                    className="py-2 px-5 bg-teal-primary text-white font-semibold rounded-lg hover:bg-teal-600 transition duration-300 flex items-center"
                >
                    Select Time <FaArrowRight className="ml-2" />
                </button>
            </div>
        </div>
    );
};



const Step2_DateTimeSelection = ({ formData, setFormData, handleNext, handleBack }) => {
    
    
    const mockTimeSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'
    ];

    const generateDates = () => {
        const dates = [];
        for (let i = 1; i <= 5; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            dates.push(date.toISOString().split('T')[0]); // YYYY-MM-DD format
        }
        return dates;
    };
    const availableDates = generateDates();

    const handleDateSelect = (date) => {
        setFormData(prev => ({ ...prev, appointmentDate: date, appointmentTime: '' })); // Clear time when date changes
    };

    const handleTimeSelect = (time) => {
        setFormData(prev => ({ ...prev, appointmentTime: time }));
    };

    const isNextDisabled = !formData.appointmentDate || !formData.appointmentTime;

    if (!formData.doctor) {
        return <p className="text-red-500 text-center py-8">Error: Doctor selection missing.</p>;
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">
                2. Select Date & Time
            </h2>
            
            {/* Doctor Info Card */}
            <div className="bg-blue-50 p-4 rounded-lg flex justify-between items-center shadow-inner">
                <div>
                    <h3 className="text-xl font-bold text-blue-800">{formData.doctor.name}</h3>
                    <p className="text-sm text-blue-600">{formData.doctor.specialty} | {formData.doctor.location}</p>
                </div>
                <p className='flex items-center text-lg font-semibold text-green-700'>
                    <FaRupeeSign className='w-4 h-4 mr-1' />{formData.doctor.fee}
                </p>
            </div>

            {/* Date Selection Scrollbar */}
            <div className="mt-6">
                <p className="font-semibold text-gray-700 mb-3 flex items-center"><FaCalendarAlt className='mr-2' /> Select a Date:</p>
                <div className="flex space-x-3 overflow-x-auto pb-3">
                    {availableDates.map(dateStr => {
                        const date = new Date(dateStr);
                        const isSelected = formData.appointmentDate === dateStr;
                        return (
                            <button
                                key={dateStr}
                                onClick={() => handleDateSelect(dateStr)}
                                className={`flex-shrink-0 w-24 h-24 p-2 rounded-xl text-center border-2 transition duration-200 ${
                                    isSelected 
                                        ? 'bg-teal-primary text-white border-teal-primary shadow-md' 
                                        : 'bg-white text-gray-800 border-gray-300 hover:border-teal-primary'
                                }`}
                            >
                                <span className="block text-sm font-semibold">{date.toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                                <span className="block text-3xl font-bold">{date.getDate()}</span>
                                <span className="block text-xs">{date.toLocaleDateString('en-IN', { month: 'short' })}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Time Slot Grid */}
            {formData.appointmentDate && (
                <div className="mt-6">
                    <p className="font-semibold text-gray-700 mb-3 flex items-center"><FaClock className='mr-2' /> Select a Time Slot:</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {mockTimeSlots.map(time => {
                            const isSelected = formData.appointmentTime === time;
                            return (
                                <button
                                    key={time}
                                    onClick={() => handleTimeSelect(time)}
                                    className={`py-2 px-3 rounded-lg border transition duration-150 font-medium ${
                                        isSelected 
                                            ? 'bg-teal-primary text-white border-teal-primary shadow-sm' 
                                            : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    {time}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t mt-6">
                <button
                    onClick={handleBack}
                    className="py-2 px-5 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition duration-300 flex items-center"
                >
                    <FaArrowLeft className="mr-2" /> Back
                </button>
                <button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className={`py-2 px-5 text-white font-semibold rounded-lg transition duration-300 flex items-center ${
                        isNextDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    Review & Pay <FaArrowRight className="ml-2" />
                </button>
            </div>
        </div>
    );
};



const Step3_Summary = ({ formData, handleBack, handlePayment }) => {
    
    
    const formattedDate = new Date(formData.appointmentDate).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 border-b pb-2 mb-4">
                3. Review and Confirmation
            </h2>

            {/* Appointment Summary */}
            <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-teal-primary space-y-3">
                <h3 className="text-xl font-bold text-gray-900">Your Appointment Details</h3>
                
                <div className="grid grid-cols-2 gap-y-3">
                    <p className="font-semibold text-gray-700">Doctor:</p>
                    <p className="text-gray-800">{formData.doctor?.name} ({formData.doctor?.specialty})</p>

                    <p className="font-semibold text-gray-700">Date:</p>
                    <p className="text-gray-800 font-medium">{formattedDate}</p> {/* NEW DATE DISPLAY */}

                    <p className="font-semibold text-gray-700">Time:</p>
                    <p className="text-gray-800 font-medium">{formData.appointmentTime}</p> {/* NEW TIME DISPLAY */}

                    <p className="font-semibold text-gray-700">Location:</p>
                    <p className="text-gray-800">{formData.doctor?.location}</p>
                </div>
            </div>

            {/* Fee and Payment */}
            <div className="bg-green-50 p-6 rounded-xl shadow-lg border-l-4 border-green-400">
                <h3 className="text-xl font-bold text-green-800 mb-3">Total Payable</h3>
                <div className="flex justify-between items-center">
                    <p className="text-2xl font-extrabold text-green-700 flex items-center">
                        <FaRupeeSign className="w-5 h-5 mr-1" />{formData.doctor?.fee}
                    </p>
                    <button
                        onClick={handlePayment}
                        className="py-3 px-6 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-300 flex items-center"
                    >
                        <FaLock className="mr-2" /> Pay Now
                    </button>
                </div>
                <p className="text-sm text-gray-600 mt-2">Secure payment via third-party gateway.</p>
            </div>


            {/* Navigation Buttons */}
            <div className="flex justify-start pt-6 border-t mt-6">
                <button
                    onClick={handleBack}
                    className="py-2 px-5 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition duration-300 flex items-center"
                >
                    <FaArrowLeft className="mr-2" /> Back
                </button>
            </div>
        </div>
    );
};



const AppointmentPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        doctor: location.state?.selectedDoctor || null,
        appointmentDate: '',
        appointmentTime: '',
    });

    const handleNext = () => setStep(prev => prev < 3 ? prev + 1 : prev);
    const handleBack = () => setStep(prev => prev > 1 ? prev - 1 : prev);

    const handlePayment = () => {
        alert(`Payment of ₹${formData.doctor.fee} successfully processed! Appointment confirmed for ${formData.appointmentDate} at ${formData.appointmentTime}.`);
        navigate('/profile'); // Redirect to profile to see the new appointment
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return <Step1_BookingDetails {...{ formData, setFormData, handleNext, navigate }} />;
            case 2:
                return <Step2_DateTimeSelection {...{ formData, setFormData, handleNext, handleBack }} />;
            case 3:
                return <Step3_Summary {...{ formData, handleBack, handlePayment }} />;
            default:
                return <Step1_BookingDetails {...{ formData, setFormData, handleNext, navigate }} />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg min-h-[80vh]">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
                Book Your Appointment
            </h1>
            
            {/* Step Indicator */}
            <div className="flex justify-between items-center mb-10 text-center">
                {[1, 2, 3].map(s => (
                    <div key={s} className={`flex-1 ${s <= step ? 'text-teal-primary' : 'text-gray-400'}`}>
                        <FaCheckCircle className={`w-6 h-6 mx-auto mb-1 ${s < step ? 'text-green-500' : ''}`} />
                        <p className="text-sm font-semibold">Step {s}</p>
                    </div>
                ))}
            </div>

            {/* Step Content */}
            <div className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100">
                {renderStep()}
            </div>
        </div>
    );
};

export default AppointmentPage;