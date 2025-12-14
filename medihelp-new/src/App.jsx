
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RegistrationPage from './pages/RegistrationPage';
import FAQPage from './pages/FAQPage.jsx';

import Header from './components/Header';
import Footer from './components/Footer';


import HomePage from './pages/HomePage';
import SpecialistsPage from './pages/SpecialistsPage';
import AppointmentPage from './pages/AppointmentPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound'; // For the 404 catch-all

const App = () => {
    return (
        <Router> 
         
            <div className="flex flex-col min-h-screen bg-health-bg font-sans">
                
                <Header />

            
                <main className="flex-grow">
                    <Routes>
                        {/* Core Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/specialists" element={<SpecialistsPage />} />
                        <Route path="/appointment" element={<AppointmentPage />} />
                        
                        {/* Auth and Profile Routes */}
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegistrationPage />} /> 
                        <Route path="/profile" element={<ProfilePage />} />
                        
                        {/* Legal Routes - CORRECTED PATHS */}
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/terms-of-service" element={<TermsOfService />} />
                        <Route path="/faq" element={<FAQPage />} />

                        {/* Catch-all for 404 */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>

                <Footer />
                
            </div>
        </Router>
    );
};

export default App;