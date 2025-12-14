
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaHeartbeat } from 'react-icons/fa';

const Footer = () => {
    
    
    return (
        <footer className="bg-teal-primary text-white mt-8 pt-10 pb-6 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* 1. Main Footer Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-teal-600 pb-8">
                    
                    {/* Brand Section */}
                    <div>
                        <h3 className="text-2xl font-bold mb-3 flex items-center">
                            <FaHeartbeat className="w-5 h-5 mr-2" /> MediHelp
                        </h3>
                        <p className="text-sm text-gray-200">
                            Your personalized platform for on-demand healthcare services, connecting you with specialists anytime, anywhere.
                        </p>
                    </div>
                    
                    {/* Quick Links Section */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/specialists" className="hover:text-teal-200 transition duration-200">Find a Specialist</Link></li>
                            <li><Link to="/appointment" className="hover:text-teal-200 transition duration-200">Book Appointment</Link></li>
                            <li><Link to="/profile" className="hover:text-teal-200 transition duration-200">My Profile</Link></li>
                        </ul>
                    </div>

                    {/* Legal Section - CORRECTED LINKS HERE */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Legal & Info</h4>
                        <ul className="space-y-2 text-sm">
                            {/* Corrected path: /privacy-policy */}
                            <li><Link to="/privacy-policy" className="hover:text-teal-200 transition duration-200">Privacy Policy</Link></li>
                            {/* Corrected path: /terms-of-service */}
                            <li><Link to="/terms-of-service" className="hover:text-teal-200 transition duration-200">Terms of Service</Link></li>
                            <li><Link to="/faq" className="hover:text-teal-200 transition duration-200">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Socials */}
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
                        <div className="flex space-x-4">
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook className="h-6 w-6 hover:text-teal-200" /></a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter className="h-6 w-6 hover:text-teal-200" /></a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin className="h-6 w-6 hover:text-teal-200" /></a>
                        </div>
                    </div>
                </div>
                
                {/* 2. Copyright and Attribution */}
                <div className="mt-6 text-center text-sm text-gray-300">
                    &copy; {new Date().getFullYear()} MediHelp. All rights reserved. Developed by [Your Name].
                </div>
            </div>
        </footer>
    );
};

export default Footer;