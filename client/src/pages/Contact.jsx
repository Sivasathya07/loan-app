
import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thanks for contacting us! We will follow up via email.");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="container mx-auto py-8 px-4 relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50 -z-20"></div>
            <div className="fixed inset-0 opacity-8 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cg fill-rule="evenodd"%3E%3Cg fill="%23059669" fill-opacity="0.4"%3E%3Cpath d="M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z" opacity=".5"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-10 left-10 w-64 h-64 bg-gradient-to-r from-emerald-200 to-green-200 rounded-full opacity-15 animate-pulse -z-10"></div>
            
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-10 animate-fade-in">Contact & Support</h1>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {/* Contact Form */}
                <div className="bg-gradient-to-br from-white to-emerald-50 p-8 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300">
                    <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                className="input-field"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 mb-1">Message</label>
                            <textarea
                                className="input-field"
                                rows="4"
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary transform hover:scale-105 transition-all duration-200">Submit Query</button>
                    </form>
                </div>

                {/* Info & FAQs */}
                <div className="space-y-8">
                    <div className="bg-gradient-to-r from-primary via-emerald-600 to-orange-600 text-white p-8 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300">
                        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
                        <div className="space-y-4">
                            <p className="flex items-center gap-3">
                                <FaPhone /> +1 (555) 123-4567
                            </p>
                            <p className="flex items-center gap-3">
                                <FaEnvelope /> support@loanapp.com
                            </p>
                            <p className="flex items-center gap-3">
                                <FaMapMarkerAlt /> 123 Finance Street, New York, NY 10001
                            </p>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            <details className="group">
                                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center text-gray-700">
                                    <span>How long does approval take?</span>
                                    <FaChevronDown className="transition group-open:rotate-180" />
                                </summary>
                                <p className="text-gray-600 mt-2 pl-4">Typically 24-48 hours after document verification.</p>
                            </details>
                            <hr />
                            <details className="group">
                                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center text-gray-700">
                                    <span>What documents are required?</span>
                                    <FaChevronDown className="transition group-open:rotate-180" />
                                </summary>
                                <p className="text-gray-600 mt-2 pl-4">ID proof, Address proof, and Income proof (Salary slips/ITR).</p>
                            </details>
                            <hr />
                            <details className="group">
                                <summary className="font-semibold cursor-pointer list-none flex justify-between items-center text-gray-700">
                                    <span>Can I prepay my loan?</span>
                                    <FaChevronDown className="transition group-open:rotate-180" />
                                </summary>
                                <p className="text-gray-600 mt-2 pl-4">Yes, foreclosure options are available after 6 months.</p>
                            </details>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
