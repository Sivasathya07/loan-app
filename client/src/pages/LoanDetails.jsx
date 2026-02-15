
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaLightbulb } from 'react-icons/fa';
import api from '../utils/api';

const ForeclosureCalculator = ({ loanAmount, interestRate, tenure }) => {
    const [extraPayment, setExtraPayment] = useState(0);

    // Simple mock calculation
    const originalInterest = (loanAmount * (interestRate / 100)) * (tenure / 12);
    const newPrincipal = Math.max(0, loanAmount - extraPayment);
    const newInterest = (newPrincipal * (interestRate / 100)) * (tenure / 12);
    const savings = originalInterest - newInterest;

    return (
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
            <div className="flex gap-4 items-end mb-4">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">If I allow a lump-sum payment of:</label>
                    <input
                        type="number"
                        value={extraPayment}
                        onChange={(e) => setExtraPayment(Number(e.target.value))}
                        className="input-field"
                        placeholder="Enter amount"
                        max={loanAmount}
                    />
                </div>
            </div>

            {extraPayment > 0 && (
                <div className="bg-indigo-100 p-4 rounded text-indigo-900">
                    <div className="font-bold">Estimated Savings: {savings.toFixed(2)}</div>
                    <div className="text-sm mt-1">
                        By paying <strong>{extraPayment}</strong> now, you could settle the loan earlier or reduce your total interest burden.
                    </div>
                </div>
            )}
        </div>
    );
};

const LoanDetails = () => {
    const { id } = useParams();
    const [loan, setLoan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLoan = async () => {
            try {
                const { data } = await api.get(`/loans/${id}`);
                setLoan(data);
            } catch (error) {
                console.error("Error fetching loan:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchLoan();
    }, [id]);

    if (loading) return <div className="text-center p-10">Loading loan details...</div>;
    if (!loan) return <div className="text-center p-10 text-red-500">Loan not found.</div>;

    // Mock calculations for display
    const interestRate = 12; // Flat 12% for example
    const monthlyInterest = (loan.loanAmount * (interestRate / 100)) / 12;
    const emi = (loan.loanAmount / loan.loanTenure) + monthlyInterest;

    return (
        <div className="container mx-auto py-10 max-w-4xl">
            <Link to="/dashboard" className="text-primary hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>

            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Loan Details</h1>
                    <p className="text-gray-500">Application ID: #{loan._id.toUpperCase()}</p>
                </div>
                <span className={`px-4 py-2 rounded-full font-bold ${loan.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    loan.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                    {loan.status}
                </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">Application Info</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Amount Requested:</span>
                            <span className="font-bold text-gray-900">{loan.loanAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Tenure:</span>
                            <span className="font-bold text-gray-900">{loan.loanTenure} Months</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Purpose:</span>
                            <span className="font-bold text-gray-900">{loan.loanPurpose}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Applied Date:</span>
                            <span className="font-bold text-gray-900">{new Date(loan.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">Repayment Estimate</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Interest Rate:</span>
                            <span className="font-bold text-gray-900">{interestRate}% p.a.</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Monthly EMI:</span>
                            <span className="font-bold text-primary text-xl">{emi.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Total Interest (approx):</span>
                            <span className="font-bold text-gray-900">{(monthlyInterest * loan.loanTenure).toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {loan.adminRemarks && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-8 rounded shadow-sm">
                    <h3 className="text-blue-800 font-bold mb-1">Admin Remarks:</h3>
                    <p className="text-blue-700">{loan.adminRemarks}</p>
                </div>
            )}

            {/* Early Settlement Calculator */}
            {loan.status === 'Approved' && (
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                    <div className="px-6 py-4 border-b border-gray-200 bg-indigo-50">
                        <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
                            <FaLightbulb /> Foreclosure / Early Settlement Estimator
                        </h3>
                    </div>
                    <div className="p-6">
                        <p className="text-gray-600 mb-4">
                            See how much you can save by settling your loan early or making part-payments.
                        </p>
                        <ForeclosureCalculator loanAmount={loan.loanAmount} interestRate={12} tenure={loan.loanTenure} />
                    </div>
                </div>
            )}

            {/* Mock Schedule */}
            {loan.status === 'Approved' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-700">Repayment Schedule (Mock)</h3>
                    </div>
                    <div className="overflow-x-auto max-h-64">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50 sticky top-0">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Principal</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Interest</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total EMI</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {Array.from({ length: loan.loanTenure }).map((_, idx) => (
                                    <tr key={idx}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{idx + 1}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{(loan.loanAmount / loan.loanTenure).toFixed(2)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{monthlyInterest.toFixed(2)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{emi.toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LoanDetails;
