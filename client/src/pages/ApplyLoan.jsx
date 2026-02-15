
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import LoanCalculator from '../components/LoanCalculator';

const ApplyLoan = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        employmentStatus: 'Salaried',
        annualIncome: '',
        loanPurpose: ''
    });
    const [loanAmount, setLoanAmount] = useState(10000);
    const [loanTenure, setLoanTenure] = useState(12);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const checkEligibility = () => {
        if (loanAmount > formData.annualIncome * 5) {
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!checkEligibility()) {
            setError("Loan amount cannot exceed 5x your annual income.");
            return;
        }

        const data = new FormData();
        Object.keys(formData).forEach(key => data.append(key, formData[key]));
        data.append('loanAmount', loanAmount);
        data.append('loanTenure', loanTenure);
        if (file) {
            data.append('documents', file);
        }

        setLoading(true);
        try {
            await api.post('/loans/apply', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit application');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-white to-emerald-50 p-8 rounded-lg shadow-2xl relative z-20">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23DDB892" fill-opacity="0.4" fill-rule="evenodd"%3E%3Cpath d="M0 0h20v20H0V0zm10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm10 0a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20h20v20H20V20zm10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm10 0a7 7 0 1 0 0-14 7 7 0 0 0 0 14z"/%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r from-[#DDB892] to-orange-200 rounded-full opacity-20 animate-pulse -z-10"></div>
            
            <h2 className="text-2xl font-bold mb-6 text-gray-800 animate-fade-in">Loan Application Form</h2>

            <LoanCalculator
                amount={loanAmount}
                tenure={loanTenure}
                setAmount={setLoanAmount}
                setTenure={setLoanTenure}
            />

            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-6">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            className="input-field"
                            required
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Email</label>
                        <input
                            type="email"
                            className="input-field"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Phone</label>
                        <input
                            type="tel"
                            className="input-field"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Annual Income</label>
                        <input
                            type="number"
                            className="input-field"
                            required
                            value={formData.annualIncome}
                            onChange={(e) => setFormData({ ...formData, annualIncome: Number(e.target.value) })}
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Employment Status</label>
                        <select
                            className="input-field"
                            value={formData.employmentStatus}
                            onChange={(e) => setFormData({ ...formData, employmentStatus: e.target.value })}
                        >
                            <option value="Salaried">Salaried</option>
                            <option value="Self-Employed">Self-Employed</option>
                            <option value="Unemployed">Unemployed</option>
                            <option value="Student">Student</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1">Purpose of Loan</label>
                        <input
                            type="text"
                            className="input-field"
                            required
                            value={formData.loanPurpose}
                            onChange={(e) => setFormData({ ...formData, loanPurpose: e.target.value })}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-medium mb-1">Address</label>
                        <textarea
                            className="input-field"
                            rows="3"
                            required
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        ></textarea>
                    </div>
                </div>

                <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Documents</h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <input
                            type="file"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="hidden"
                            id="file-upload"
                            accept=".pdf,.jpg,.jpeg,.png"
                        />
                        <label htmlFor="file-upload" className="cursor-pointer text-primary font-medium hover:underline">
                            {file ? file.name : "Upload ID Proof / Salary Slip (PDF/JPG)"}
                        </label>
                        <p className="text-gray-500 text-sm mt-2">Max file size: 5MB</p>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className={`btn-primary px-8 py-3 text-lg bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary transform hover:scale-105 transition-all duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={loading}
                    >
                        {loading ? 'Submitting...' : 'Submit Application'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ApplyLoan;
