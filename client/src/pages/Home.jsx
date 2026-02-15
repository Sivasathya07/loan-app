
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBolt, FaChartLine, FaFileAlt } from 'react-icons/fa';

const Home = () => {
    return (
        <div className="flex flex-col gap-16 pb-12 relative">
            {/* Background Image */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#DDB892] via-white to-orange-50 -z-20"></div>
            <div className="fixed inset-0 opacity-10 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23DDB892" fill-opacity="0.4"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-20 right-10 w-72 h-72 bg-gradient-to-r from-[#DDB892] to-orange-200 rounded-full opacity-20 animate-pulse -z-10"></div>
            <div className="fixed bottom-20 left-10 w-96 h-96 bg-gradient-to-r from-green-200 to-[#DDB892] rounded-full opacity-15 animate-bounce -z-10" style={{animationDuration: '3s'}}></div>
            
            {/* Hero Section */}
            <section className="flex flex-col items-center justify-center min-h-[70vh] text-center bg-gradient-to-r from-white/90 to-[#DDB892]/20 backdrop-blur-sm rounded-3xl shadow-xl p-10 transform hover:scale-105 transition-transform duration-300">
                <h1 className="text-6xl font-extrabold text-primary mb-6 leading-tight animate-fade-in">
                    Financial Freedom <br /> <span className="text-secondary animate-pulse">starts here.</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed animate-slide-up">
                    Get your loan approved instantly with our hassle-free digital application process.
                    Competitive interest rates, flexible tenures, and zero hidden charges.
                </p>
                <div className="flex gap-4 animate-fade-in-delay">
                    <Link to="/register" className="bg-gradient-to-r from-primary to-emerald-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:from-emerald-600 hover:to-primary transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-2">
                        Get Started Now
                    </Link>
                    <Link to="/loan-types" className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-gradient-to-r hover:from-primary hover:to-emerald-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                        Explore Loans
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-6xl mx-auto w-full">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-800">Why choose LoanApp?</h2>
                    <p className="text-gray-500 mt-2">We make borrowing simple, transparent, and fast.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gradient-to-br from-white to-[#DDB892]/20 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                        <div className="text-5xl mb-4 text-primary animate-bounce"><FaBolt /></div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Quick Approval</h3>
                        <p className="text-gray-600">Get your loan approved within 24 hours of document submission. No long waiting periods.</p>
                    </div>
                    <div className="bg-gradient-to-br from-white to-green-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                        <div className="text-5xl mb-4 text-primary animate-pulse"><FaChartLine /></div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Low Interest</h3>
                        <p className="text-gray-600">Interest rates starting as low as 10% per annum with special offers for existing customers.</p>
                    </div>
                    <div className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                        <div className="text-5xl mb-4 text-primary animate-bounce" style={{animationDelay: '0.5s'}}><FaFileAlt /></div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-800">Minimal Docs</h3>
                        <p className="text-gray-600">Paperless process. Just upload your ID and income proof securely online.</p>
                    </div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="bg-gradient-to-r from-primary via-emerald-600 to-orange-600 text-white rounded-3xl p-12 text-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <h2 className="text-3xl font-bold mb-12 animate-fade-in">How it works</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="relative transform hover:scale-110 transition-transform duration-300">
                        <div className="text-4xl font-bold text-secondary opacity-70 mb-2 animate-pulse">01</div>
                        <h3 className="text-xl font-bold mb-2">Register</h3>
                        <p className="text-gray-200">Create your account in seconds.</p>
                    </div>
                    <div className="relative transform hover:scale-110 transition-transform duration-300">
                        <div className="text-4xl font-bold text-secondary opacity-70 mb-2 animate-pulse" style={{animationDelay: '0.5s'}}>02</div>
                        <h3 className="text-xl font-bold mb-2">Apply</h3>
                        <p className="text-gray-200">Choose loan amount & tenure.</p>
                    </div>
                    <div className="relative transform hover:scale-110 transition-transform duration-300">
                        <div className="text-4xl font-bold text-secondary opacity-70 mb-2 animate-pulse" style={{animationDelay: '1s'}}>03</div>
                        <h3 className="text-xl font-bold mb-2">Upload</h3>
                        <p className="text-gray-200">Submit required documents.</p>
                    </div>
                    <div className="relative transform hover:scale-110 transition-transform duration-300">
                        <div className="text-4xl font-bold text-secondary opacity-70 mb-2 animate-pulse" style={{animationDelay: '1.5s'}}>04</div>
                        <h3 className="text-xl font-bold mb-2">Disbursal</h3>
                        <p className="text-gray-200">Funds transferred to bank.</p>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="max-w-4xl mx-auto w-full text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 animate-fade-in">What our customers say</h2>
                <div className="bg-gradient-to-r from-white to-[#DDB892]/20 p-8 rounded-2xl shadow-xl border border-gray-100 italic text-lg text-gray-600 transform hover:scale-105 transition-transform duration-300">
                    "I needed funds urgently for a medical emergency. LoanApp processed my application in just 6 hours! highly recommended."
                    <div className="mt-4 font-bold text-gray-900 not-italic animate-pulse">- Sarah Mitchell</div>
                </div>
            </section>
        </div>
    );
};

export default Home;
