
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUserCircle, FaCalendarCheck, FaSignOutAlt, FaMapMarkerAlt, FaRupeeSign, FaHeart, FaSyringe, FaNotesMedical, FaHistory, FaChevronDown, FaChevronUp } from 'react-icons/fa';


const mockAppointments = [
    { id: 1, date: '2026-01-05', time: '02:00 PM', doctor: 'Dr. Priya Sharma', specialty: 'Pediatrics', fee: 1200, status: 'Upcoming' },
];


const mockHealthHistory = [
    { 
        id: 101, 
        date: '2025-11-15', 
        doctor: 'Dr. Sanjay Verma', 
        specialty: 'General Practice', 
        reason: 'Seasonal Flu', 
        diagnosis: 'Influenza A, mild dehydration.',
        meds: ['Paracetamol (500mg)', 'Electrolyte Solution'],
        notes: "Advised 3 days rest and high fluid intake. No further testing required."
    },
    { 
        id: 102, 
        date: '2024-05-20', 
        doctor: 'Dr. Karan Singh', 
        specialty: 'Cardiology', 
        reason: 'Routine checkup', 
        diagnosis: 'Normal blood pressure and ECG. Cholesterol levels slightly elevated.',
        meds: ['Atorvastatin (10mg)'],
        notes: "Patient is advised regular mild exercise (walking 30 min daily). Follow up in 6 months."
    },
];


const PastRecordItem = ({ record }) => {
    const [isOpen, setIsOpen] = useState(false);
    const Icon = isOpen ? FaChevronUp : FaChevronDown;

    return (
        <div className="border-b border-gray-200">
            <button
                className="flex justify-between items-center w-full py-3 text-left font-semibold text-gray-800 hover:text-teal-primary transition duration-200"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className='flex items-center'>
                    <FaNotesMedical className='mr-3 text-blue-500' />
                    {record.reason} ({new Date(record.date).toLocaleDateString('en-IN')})
                </span>
                <Icon className="w-4 h-4 text-teal-primary" />
            </button>
            
            {isOpen && (
                <div className="py-3 px-4 bg-gray-50 border-l-4 border-blue-400 text-gray-700 leading-relaxed mb-4 rounded-md text-sm space-y-2">
                    <p><strong>Specialist:</strong> {record.doctor} ({record.specialty})</p>
                    <p><strong>Diagnosis:</strong> {record.diagnosis}</p>
                    <p><strong>Medications:</strong> {record.meds.join(', ')}</p>
                    <p><strong>Doctor Notes:</strong> {record.notes}</p>
                </div>
            )}
        </div>
    );
};


const ProfilePage = () => {
    const navigate = useNavigate();

    // Mock User Data
    const user = { 
        name: "Dr. A. Patient", 
        email: "test@medihelp.in", 
        phone: "+91 98765 43210", 
        location: "Kalyani Nagar, Pune",
        bloodGroup: "A+",
        allergies: "Penicillin",
        conditions: "Mild Asthma",
    };
    
    // Simple logout simulation 
    const handleLogout = () => {
        alert("Logged out successfully!");
        navigate('/');
    };

    if (!user) {
        
        return (
            <div className="max-w-xl mx-auto py-20 text-center">
                <h2 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h2>
                <Link to="/login" className="mt-6 py-3 px-6 bg-teal-primary text-white font-semibold rounded-lg hover:bg-teal-600 transition duration-300">
                    Go to Login
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-10 text-center">
                My Health Dashboard
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* 1. Profile Overview (Column 1) */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-teal-primary">
                        <div className="flex items-center space-x-6 mb-6">
                            <FaUserCircle className="w-16 h-16 text-teal-primary" />
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">{user.name}</h2>
                                <p className="text-gray-600 mt-1">{user.email}</p>
                            </div>
                        </div>
                        
                        <div className="space-y-2 text-gray-700">
                            <p className="flex items-center"><FaPhone className="w-4 h-4 mr-2" /> {user.phone}</p>
                            <p className="flex items-center"><FaMapMarkerAlt className="w-4 h-4 mr-2" /> {user.location}</p>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="mt-6 w-full flex items-center justify-center py-2 px-4 text-white font-semibold bg-red-500 rounded-lg hover:bg-red-600 transition duration-200"
                        >
                            <FaSignOutAlt className="mr-2" /> Log Out
                        </button>
                    </div>

                    {/* Quick Health Metrics Card */}
                    <div className="bg-white p-6 rounded-xl shadow-xl border-l-4 border-pink-500 space-y-3">
                        <h3 className="text-xl font-bold text-pink-700 flex items-center mb-3">
                            <FaHeart className="mr-2" /> Health Summary
                        </h3>
                        <p className="text-gray-700 flex justify-between">
                            <span className="font-medium">Blood Group:</span> {user.bloodGroup}
                        </p>
                        <p className="text-gray-700 flex justify-between">
                            <span className="font-medium">Allergies:</span> <span className='text-red-500 font-semibold'>{user.allergies}</span>
                        </p>
                        <p className="text-gray-700 flex justify-between">
                            <span className="font-medium">Medical Conditions:</span> {user.conditions}
                        </p>
                        <p className="text-sm text-gray-500 pt-2 border-t mt-3 flex items-center">
                            <FaSyringe className='mr-2' /> Last Updated: 3 months ago
                        </p>
                    </div>
                </div>

                {/* 2. Appointments and History (Column 2 & 3) */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* Upcoming Appointments Section */}
                    <div className="bg-white p-6 rounded-xl shadow-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center border-b pb-3">
                            <FaCalendarCheck className="mr-3 text-teal-primary" /> Upcoming Appointments
                        </h2>
                        
                        {mockAppointments.length > 0 ? (
                            <div className="space-y-4">
                                {mockAppointments.map(app => (
                                    <div key={app.id} className="bg-blue-50 p-4 rounded-lg flex justify-between items-center border border-blue-200">
                                        <div>
                                            <p className="text-lg font-bold text-gray-800">{app.doctor} ({app.specialty})</p>
                                            <div className="mt-1 text-gray-600 text-sm space-y-1">
                                                <p><strong>Date:</strong> {new Date(app.date).toLocaleDateString('en-IN')} at {app.time}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-700">
                                                {app.status}
                                            </span>
                                            <button className="mt-2 text-xs text-red-500 hover:text-red-700 block">Cancel</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-5 text-gray-500">
                                <p>You have no upcoming appointments.</p>
                                <Link to="/specialists" className="block mt-2 text-teal-primary hover:underline font-medium">Book a specialist</Link>
                            </div>
                        )}
                    </div>
                    
                    {/* Health History Section */}
                    <div className="bg-white p-6 rounded-xl shadow-xl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center border-b pb-3">
                            <FaHistory className="mr-3 text-purple-primary" /> Past Health Records
                        </h2>
                        
                        <div className="divide-y divide-gray-100">
                            {mockHealthHistory.map(record => (
                                <PastRecordItem key={record.id} record={record} />
                            ))}
                        </div>
                        
                        {mockHealthHistory.length === 0 && (
                            <div className="text-center py-5 text-gray-500">
                                <p>No past medical records found.</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProfilePage;