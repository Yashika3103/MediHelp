
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserPlus, FaEnvelope, FaLock, FaUser, FaPhone } from 'react-icons/fa';

const RegistrationPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    
    const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);
    
    const isValidPhone = (phone) => /^\d{10}$/.test(phone); 

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        
        if (formData.fullName.length < 3) {
            setError('Full Name must be at least 3 characters long.');
            return;
        }
        if (!isValidEmail(formData.email)) {
            setError('Please enter a valid email address.');
            return;
        }
        if (!isValidPhone(formData.phone)) {
            setError('Please enter a valid 10-digit mobile number.');
            return;
        }
        if (formData.password.length < 8) {
            setError('Password must be at least 8 characters long.');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        
        console.log('Registration Attempt:', formData);
        
        
        alert('Registration Successful! Redirecting to home.');
        navigate('/'); 
    };

    return (
        <div className="flex items-center justify-center min-h-[90vh] bg-health-bg py-10">
            <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-100">
                <div className="text-center">
                    <FaUserPlus className="w-10 h-10 text-teal-primary mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900">Create Your MediHelp Account</h2>
                    <p className="mt-2 text-sm text-gray-600">Start booking appointments with top specialists today.</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    
                    {/* Full Name Input */}
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaUser className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                required
                                value={formData.fullName}
                                onChange={handleChange}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="Your Full Name"
                            />
                        </div>
                    </div>

                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaEnvelope className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>
                    
                    {/* Phone Input */}
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Mobile Number (10 digits)</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaPhone className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="phone"
                                name="phone"
                                type="number" // Use type="number" for mobile input on the web
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="9988776655"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password (Min 8 chars)</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaLock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="Minimum 8 characters"
                            />
                        </div>
                    </div>
                    
                    {/* Confirm Password Input */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaLock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="Confirm your password"
                            />
                        </div>
                    </div>
                    
                    {/* Error Message Display */}
                    {error && (
                        <p className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg border border-red-200 text-center">{error}</p>
                    )}

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-semibold text-white bg-teal-primary hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-primary transition duration-200"
                        >
                            Register Account
                        </button>
                    </div>
                </form>

                <div className="text-center text-sm">
                    <p className="text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-medium text-teal-primary hover:text-teal-600 hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegistrationPage;