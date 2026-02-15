
import React, { useState } from 'react';
import LoanCalculator from '../components/LoanCalculator';

const EMICalculatorPage = () => {
    const [amount, setAmount] = useState(10000);
    const [tenure, setTenure] = useState(12);

    return (
        <div className="container mx-auto py-10 px-4 relative">
            {/* Background Elements */}
            <div className="fixed inset-0 bg-gradient-to-br from-green-50 via-white to-emerald-50 -z-20"></div>
            <div className="fixed inset-0 opacity-8 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cg fill-rule="evenodd"%3E%3Cg fill="%2316a34a" fill-opacity="0.4"%3E%3Cpath d="M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10zm10-23c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm0 46c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm-23-23c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10zm46 0c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10-10-4.477-10-10z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-20 right-20 w-72 h-72 bg-gradient-to-r from-green-200 to-[#DDB892] rounded-full opacity-15 animate-pulse -z-10"></div>
            
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-4 animate-fade-in">EMI Calculator</h1>
            <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto animate-slide-up">
                Plan your finances better. Use our interactive calculator to check your monthly installments
                before applying for a loan.
            </p>

            <div className="max-w-3xl mx-auto bg-gradient-to-br from-white to-[#DDB892]/20 p-8 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <LoanCalculator
                    amount={amount}
                    tenure={tenure}
                    setAmount={setAmount}
                    setTenure={setTenure}
                />

                <div className="mt-8 text-sm text-gray-500 bg-gray-50 p-4 rounded text-center">
                    * Interest rates are indicative and subject to change based on credit profile.
                </div>
            </div>
        </div>
    );
};

export default EMICalculatorPage;
