
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    FaMapMarkerAlt, 
    FaStar, 
    FaCalendarAlt, 
    FaSearch, 
    FaUserMd, 
    FaRupeeSign, 
    FaSuitcase 
} from 'react-icons/fa';


import { doctorData } from '../data/doctorData'; 

const SpecialtiesPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('All');
    const navigate = useNavigate();

    
    const allSpecialties = ['All', ...new Set(doctorData.map(doc => doc.specialty))];


    const filteredDoctors = doctorData.filter(doctor => {
        const matchesSpecialty = selectedSpecialty === 'All' || doctor.specialty === selectedSpecialty;
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              doctor.location.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSpecialty && matchesSearch;
    });

    
    const handleSelectDoctor = (doctor) => {
        
        navigate('/appointment', { state: { selectedDoctor: doctor } });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-health-bg">
            <header className="text-center mb-10">
                <FaUserMd className="w-12 h-12 text-teal-primary mx-auto mb-3" />
                <h1 className="text-4xl font-extrabold text-gray-900">
                    Find Your Specialist
                </h1>
                <p className="text-lg text-gray-600 mt-2">
                    Browse top-rated Indian doctors by specialty, location, or name.
                </p>
            </header>

            {/* Filter and Search Bar */}
            <div className="bg-white p-6 rounded-xl shadow-lg mb-10 sticky top-0 z-10 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    {/* Search Input */}
                    <div className="relative col-span-1 md:col-span-2">
                        <input
                            type="text"
                            placeholder="Search by Doctor name, Specialty, or Location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                        />
                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>

                    {/* Specialty Dropdown */}
                    <select
                        value={selectedSpecialty}
                        onChange={(e) => setSelectedSpecialty(e.target.value)}
                        className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150 bg-white appearance-none"
                    >
                        {allSpecialties.map(specialty => (
                            <option key={specialty} value={specialty}>
                                {specialty === 'All' ? 'All Specialties' : specialty}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Doctor Card Display */}
            <div className="text-xl font-semibold text-gray-700 mb-6">
                Showing {filteredDoctors.length} results
            </div>

            {filteredDoctors.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredDoctors.map(doctor => {
                        
                        const ratingColor = doctor.rating >= 4.7 ? 'bg-green-600' : doctor.rating >= 4.5 ? 'bg-yellow-600' : 'bg-gray-500';

                        return (
                            
                            <div 
                                key={doctor.id} 
                                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    
                                    {/* Doctor Avatar and Specialty */}
                                    <div className="flex items-center space-x-4">
                                        {/* Placeholder for Doctor Image/Avatar */}
                                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 border-4 border-blue-200">
                                            <FaUserMd className="w-8 h-8" />
                                        </div>
                                        
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                                            <p className="text-md text-teal-primary font-semibold">{doctor.specialty}</p>
                                        </div>
                                    </div>

                                    {/* Rating Badge */}
                                    <div className={`flex items-center text-white py-1 px-3 rounded-full font-bold text-sm ${ratingColor}`}>
                                        <FaStar className="w-3 h-3 mr-1" />
                                        {doctor.rating.toFixed(1)}
                                    </div>
                                </div>

                                {/* Key Details */}
                                <div className="space-y-2 mb-6 border-t pt-4">
                                    <p className="text-gray-600 flex items-center text-sm">
                                        <FaSuitcase className="w-4 h-4 mr-2 text-blue-500" /> 
                                        {doctor.experience} years of experience
                                    </p>
                                    <p className="text-gray-600 flex items-center text-sm">
                                        <FaMapMarkerAlt className="w-4 h-4 mr-2 text-red-500" /> 
                                        {doctor.location}
                                    </p>
                                    <p className="text-gray-600 flex items-center text-sm">
                                        <FaCalendarAlt className="w-4 h-4 mr-2 text-green-500" /> 
                                        Available: {doctor.availability.join(', ')}
                                    </p>
                                </div>

                                {/* Fee and CTA */}
                                <div className="flex justify-between items-center pt-4 border-t">
                                    <p className="text-2xl font-extrabold text-green-700 flex items-center">
                                        <FaRupeeSign className="w-5 h-5 mr-1" />{doctor.fee}
                                        <span className="text-base font-normal text-gray-500 ml-1"> / Visit</span>
                                    </p>

                                    <button
                                        onClick={() => handleSelectDoctor(doctor)}
                                        className="py-2 px-5 bg-teal-primary text-white font-semibold rounded-lg shadow-md hover:bg-teal-600 transition duration-300"
                                    >
                                        Book Appointment
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-xl shadow-lg border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800">No Specialists Found</h2>
                    <p className="text-gray-600 mt-2">
                        Try broadening your search criteria or selecting "All Specialties".
                    </p>
                </div>
            )}
        </div>
    );
};

export default SpecialtiesPage;