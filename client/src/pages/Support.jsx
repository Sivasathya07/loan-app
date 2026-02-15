
import React, { useState } from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import api from '../utils/api';

const Support = () => {
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await api.post('/tickets', {
                subject: title,
                message: message
            });
            setSubmitted(true);
            setTitle('');
            setMessage('');
        } catch (err) {
            console.error("Support Ticket Error:", err);
            setError("Failed to raise ticket. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto max-w-2xl py-10 relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-white to-[#DDB892] -z-20"></div>
            <div className="fixed inset-0 opacity-6 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52"%3E%3Cpath fill="%23DDB892" fill-opacity="0.4" d="M0 17.83V0h17.83a3 3 0 0 1 0 5.77v5.06a8 8 0 0 1 0 12.34v5.06a3 3 0 0 1 0 5.77H0zM0 34.17v5.06a3 3 0 0 1 0 5.77h17.83V34.17a8 8 0 0 1 0-12.33v-5.07a3 3 0 0 1 0-5.77H0v17.83zM34.17 0H52v17.83a3 3 0 0 1-5.77 0v-5.06a8 8 0 0 1-12.33 0v5.06a3 3 0 0 1-5.77 0V0zM34.17 52v-5.06a3 3 0 0 1 5.77 0v-5.07a8 8 0 0 1 12.33 0v5.07a3 3 0 0 1 5.77 0V52H34.17z"/%3E%3C/svg%3E")'}}></div>
            <div className="fixed bottom-10 right-10 w-64 h-64 bg-gradient-to-r from-orange-200 to-[#DDB892] rounded-full opacity-15 animate-bounce -z-10" style={{animationDuration: '4s'}}></div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-6 animate-fade-in">Support & Help</h1>

            {submitted ? (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-8 rounded relative text-center">
                    <strong className="font-bold text-xl block mb-2">Ticket Raised Successfully!</strong>
                    <span className="block sm:inline">Our support team will get back to you within 24 hours.</span>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-green-800 underline hover:text-green-900"
                    >
                        Raise another ticket
                    </button>
                </div>
            ) : (
                <div className="bg-gradient-to-br from-white to-[#DDB892]/20 p-8 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                    <p className="text-gray-600 mb-6">
                        Having trouble? Fill out the form below and we'll help you resolve your issue.
                    </p>

                    {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Subject / Issue Type</label>
                            <select
                                className="input-field"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            >
                                <option value="">Select an option...</option>
                                <option value="Loan Status Query">Loan Status Query</option>
                                <option value="Document Upload Issue">Document Upload Issue</option>
                                <option value="Repayment Query">Repayment Query</option>
                                <option value="Technical Issue">Technical Issue</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Description</label>
                            <textarea
                                className="input-field"
                                rows="5"
                                placeholder="Describe your issue in detail..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-3 text-lg bg-gradient-to-r from-primary to-orange-600 hover:from-orange-600 hover:to-primary transform hover:scale-105 transition-all duration-200"
                        >
                            {loading ? 'Submitting...' : 'Submit Ticket'}
                        </button>
                    </form>
                </div>
            )}

            <div className="mt-10 grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                    <div className="text-3xl mb-2 text-emerald-600 animate-bounce"><FaEnvelope /></div>
                    <h3 className="font-bold text-emerald-800">Email Support</h3>
                    <p className="text-emerald-600">admin@loanapp.com</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg text-center transform hover:scale-105 transition-transform duration-300 shadow-lg">
                    <div className="text-3xl mb-2 text-green-600 animate-pulse"><FaPhone /></div>
                    <h3 className="font-bold text-green-800">Helpline</h3>
                    <p className="text-green-600">1800-123-4567</p>
                </div>
            </div>
        </div>
    );
};

export default Support;
