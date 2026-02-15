
import React from 'react';
import { FaRocket, FaGem, FaLock } from 'react-icons/fa';

const About = () => {
    return (
        <div className="bg-gradient-to-br from-white to-emerald-50 rounded-lg shadow-xl overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23DDB892" fill-opacity="0.4" fill-rule="evenodd"%3E%3Ccircle cx="3" cy="3" r="3"/%3E%3Ccircle cx="13" cy="13" r="3"/%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-[#DDB892] to-orange-200 rounded-full opacity-10 -translate-y-48 translate-x-48"></div>
            
            <div className="bg-gradient-to-r from-primary via-emerald-600 to-orange-600 text-white p-10 text-center relative">
                <h1 className="text-4xl font-bold mb-4 animate-fade-in">About Us</h1>
                <p className="text-xl max-w-2xl mx-auto animate-slide-up">Empowering dreams through accessible and transparent financial solutions.</p>
            </div>

            <div className="p-8 max-w-5xl mx-auto space-y-12">
                <section>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-2 border-secondary pb-2 inline-block">Our Organization</h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Established in 2020, LoanApp has rapidly grown to become a trusted name in digital lending.
                        We combine cutting-edge technology with traditional banking values to offer a seamless loan
                        application experience. Our goal is to eliminate the paperwork and waiting times associated
                        with traditional banks.
                    </p>
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                    <section className="bg-gradient-to-br from-[#DDB892]/20 to-white p-6 rounded-lg border border-gray-200 transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
                        <h2 className="text-2xl font-bold text-primary mb-3">Our Vision</h2>
                        <p className="text-gray-700">
                            To be the world's most customer-centric financial platform, where individuals and businesses
                            can find and discover the funds they need to achieve their aspirations.
                        </p>
                    </section>
                    <section className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg border border-gray-200 transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
                        <h2 className="text-2xl font-bold text-primary mb-3">Our Mission</h2>
                        <p className="text-gray-700">
                            To provide fast, fair, and flexible financial products through innovation and data-driven
                            insights, ensuring financial inclusion for everyone.
                        </p>
                    </section>
                </div>

                <section>
                    <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Why Choose Us?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 transform hover:scale-110 transition-all duration-300">
                            <div className="text-4xl mb-2 text-primary animate-bounce"><FaRocket /></div>
                            <h3 className="text-xl font-bold mb-2">Fast Processing</h3>
                            <p className="text-gray-600">Approvals in as little as 24 hours.</p>
                        </div>
                        <div className="text-center p-4 transform hover:scale-110 transition-all duration-300">
                            <div className="text-4xl mb-2 text-primary animate-pulse"><FaGem /></div>
                            <h3 className="text-xl font-bold mb-2">Transparency</h3>
                            <p className="text-gray-600">No hidden charges or surprise fees.</p>
                        </div>
                        <div className="text-center p-4 transform hover:scale-110 transition-all duration-300">
                            <div className="text-4xl mb-2 text-primary animate-bounce" style={{animationDelay: '0.5s'}}><FaLock /></div>
                            <h3 className="text-xl font-bold mb-2">Secure</h3>
                            <p className="text-gray-600">Bank-grade security for your data.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
