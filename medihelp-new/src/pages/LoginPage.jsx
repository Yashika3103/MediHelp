
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignInAlt, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); 
    const navigate = useNavigate();

    
    const isValidEmail = (email) => {
        return /\S+@\S+\.\S+/.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        
        if (!isValidEmail(email)) {
            setError('Please enter a valid email address.');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        
        if (email === 'user@test.com' && password === 'password') {
            alert('Login Successful! Welcome back.');
            navigate('/profile'); 
        } else if (email === 'doctor@test.com' && password === 'password') {
            alert('Doctor Login Successful!');
            navigate('/profile'); 
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[90vh] bg-health-bg py-10">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-xl shadow-2xl border border-gray-100">
                <div className="text-center">
                    <FaSignInAlt className="w-10 h-10 text-teal-primary mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-gray-900">Sign In to MediHelp</h2>
                    <p className="mt-2 text-sm text-gray-600">Access your appointments and health records.</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    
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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="user@test.com"
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaLock className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-teal-primary focus:border-teal-primary transition duration-150"
                                placeholder="Enter your password"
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
                            Sign In
                        </button>
                    </div>
                </form>

                {/* Registration Link */}
                <div className="text-center text-sm">
                    <p className="text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-medium text-teal-primary hover:text-teal-600 hover:underline flex items-center justify-center mt-2">
                            <FaUserPlus className="w-4 h-4 mr-1" /> Register Now
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;