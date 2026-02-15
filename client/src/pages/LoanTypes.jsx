
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DynamicIcon from '../components/DynamicIcon';
import api from '../utils/api';

const LoanTypes = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const { data } = await api.get('/loans/plans');
                if (data.length > 0) {
                    setLoans(data);
                } else {
                    // Fallback or empty? keeping empty for now or maybe we should keep the hardcoded as initial state if fetch fails?
                    // But requirement is to edit plans. So we rely on DB.
                    // If DB is empty, admin needs to add plans.
                }
            } catch (error) {
                console.error("Failed to fetch plans", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPlans();
    }, []);

    return (
        <div className="container mx-auto py-8 relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-white to-[#DDB892] -z-20"></div>
            <div className="fixed inset-0 opacity-5 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"%3E%3Cg fill="%23DDB892" fill-opacity="0.4" fill-rule="evenodd"%3E%3Cpath d="M0 40L40 0H20L0 20M40 40V20L20 40"/%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-20 left-10 w-72 h-72 bg-gradient-to-r from-orange-200 to-[#DDB892] rounded-full opacity-15 animate-pulse -z-10"></div>
            
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-10 animate-fade-in">Our Loan Products</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                {loading ? (
                    <div className="col-span-full text-center py-10 text-gray-500">Loading plans...</div>
                ) : loans.length === 0 ? (
                    <div className="col-span-full text-center py-10 text-gray-500">No loan plans available. Please check back later.</div>
                ) : (
                    loans.map((loan, index) => (
                        <div key={index} className="bg-gradient-to-br from-white to-[#DDB892]/20 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 transform hover:scale-105 hover:-translate-y-2">
                            <div className="p-8">
                                <div className="text-5xl mb-4 text-primary animate-bounce" style={{animationDelay: `${index * 0.2}s`}}>
                                    <DynamicIcon iconName={loan.icon} size={48} />
                                </div>
                                <h2 className="text-2xl font-bold text-primary mb-3">{loan.title}</h2>
                                <p className="text-gray-600 mb-6">{loan.desc}</p>
                                <ul className="space-y-2 mb-6 text-sm text-gray-500">
                                    {loan.details.map((detail, idx) => (
                                        <li key={idx} className="flex items-center transform hover:translate-x-2 transition-transform duration-200">
                                            <span className="w-2 h-2 bg-gradient-to-r from-secondary to-primary rounded-full mr-2 animate-pulse"></span>
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                                <Link to="/apply-loan" className="btn-secondary inline-block transform hover:scale-105 transition-all duration-200 bg-gradient-to-r from-secondary to-primary hover:from-primary hover:to-secondary text-white">Apply Now</Link>
                            </div>
                        </div>
                    )))}
            </div>
        </div>
    );
};

export default LoanTypes;
