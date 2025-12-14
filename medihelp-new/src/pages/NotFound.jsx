
import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationCircle, FaHome, FaUserMd, FaHeartbeat } from 'react-icons/fa';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center bg-health-bg py-20 px-4">
            
            <FaExclamationCircle className="w-16 h-16 text-red-500 mb-6 animate-pulse" />

            <h1 className="text-7xl font-extrabold text-gray-900 mb-4">404</h1>
            <h2 className="text-3xl font-bold text-gray-700 mb-6">
                Page Not Found
            </h2>

            <p className="text-lg text-gray-600 mb-8 max-w-md">
                We're sorry, but the URL you requested could not be located. It might have been moved or doesn't exist.
            </p>

            <div className="flex space-x-4">
                <Link 
                    to="/" 
                    className="flex items-center py-3 px-6 bg-teal-primary text-white font-semibold rounded-lg shadow-md hover:bg-teal-600 transition duration-300"
                >
                    <FaHome className="mr-2" /> Go to Homepage
                </Link>
                <Link 
                    to="/specialists" 
                    className="flex items-center py-3 px-6 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
                >
                    <FaUserMd className="mr-2" /> Find a Specialist
                </Link>
            </div>
            
            <p className="text-sm text-gray-500 mt-8 flex items-center">
                <FaHeartbeat className="mr-1 text-pink-500" /> Need urgent help? Please contact a hospital directly.
            </p>
        </div>
    );
};

export default NotFound;