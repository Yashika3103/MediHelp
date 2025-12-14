
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaHeartbeat, FaUserMd, FaCalendarCheck, FaUserCircle, FaHome } from 'react-icons/fa';

const Header = () => {
    
    const linkStyle = ({ isActive }) =>
        `flex items-center space-x-2 px-3 py-2 rounded-lg transition duration-200 text-sm md:text-base ${
            isActive ? 'bg-teal-primary text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'
        }`;

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo and Branding */}
                    <div className="flex items-center">
                        <Link to="/" className="text-xl md:text-2xl font-bold text-teal-primary flex items-center tracking-tight">
                            <FaHeartbeat className="w-6 h-6 mr-2" />
                            MediHelp
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex space-x-1 md:space-x-4">
                        <NavLink to="/" className={linkStyle}>
                            <FaHome />
                            <span className="hidden sm:inline">Home</span>
                        </NavLink>
                        
                        <NavLink to="/specialists" className={linkStyle}>
                            <FaUserMd />
                            <span className="hidden sm:inline">Specialists</span>
                        </NavLink>
                        
                        <NavLink to="/appointment" className={linkStyle}>
                            <FaCalendarCheck />
                            <span className="hidden sm:inline">Book Now</span>
                        </NavLink>
                    </nav>

                    {/* User Profile / Login Link */}
                    <div className="flex items-center">
                        <Link 
                            to="/login" 
                            className="text-gray-600 hover:text-teal-primary transition duration-200 flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            <FaUserCircle className="w-5 h-5" />
                            <span className="text-sm md:text-base font-medium hidden sm:inline">Login / Profile</span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;