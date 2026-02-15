
import React, { useState, useEffect } from 'react';

const LoanCalculator = ({ amount, tenure, setAmount, setTenure }) => {
    const [emi, setEmi] = useState(0);
    const interestRate = 10; // 10% annual interest

    useEffect(() => {
        if (amount && tenure) {
            const r = interestRate / 12 / 100;
            const n = tenure;
            const calcEmi = amount * r * (Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
            setEmi(Math.round(calcEmi));
        } else {
            setEmi(0);
        }
    }, [amount, tenure]);

    return (
        <div className="bg-[#EFEBE9] p-6 rounded-lg border border-[#D7CCC8] mb-6">
            <h3 className="text-lg font-semibold text-[#5D4037] mb-4">EMI Calculator</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-[#5D4037]">Loan Amount</label>
                    <input
                        type="number"
                        className="input-field"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-[#5D4037]">Tenure (Months)</label>
                    <input
                        type="number"
                        className="input-field"
                        value={tenure}
                        onChange={(e) => setTenure(Number(e.target.value))}
                    />
                </div>
            </div>
            <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-[#8D6E63]">Interest Rate: {interestRate}% p.a.</span>
                <div className="text-2xl font-bold text-[#3E2723]">
                    Your EMI: {emi.toLocaleString()}/mo
                </div>
            </div>
        </div>
    );
};

export default LoanCalculator;
