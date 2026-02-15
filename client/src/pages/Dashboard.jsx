
import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaPlus } from 'react-icons/fa';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const [loans, setLoans] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const { data } = await api.get('/loans/myloans');
                setLoans(data);
            } catch (error) {
                console.error("Error fetching loans:", error);
            }
        };
        fetchLoans();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Approved': return 'bg-green-100 text-green-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            case 'Under Review': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800'; // Submitted
        }
    };

    const stats = {
        total: loans.length,
        approved: loans.filter(l => l.status === 'Approved').length,
        pending: loans.filter(l => l.status === 'Submitted' || l.status === 'Under Review').length,
        rejected: loans.filter(l => l.status === 'Rejected').length,
        totalAmount: loans.reduce((acc, curr) => acc + curr.loanAmount, 0)
    };

    return (
        <div className="pb-10 relative">
            {/* Background Image */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#DDB892] via-white to-green-50 -z-20"></div>
            <div className="fixed inset-0 opacity-5 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cg fill-rule="evenodd"%3E%3Cg fill="%23DDB892" fill-opacity="0.4"%3E%3Cpath d="M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-10 right-20 w-64 h-64 bg-gradient-to-r from-[#DDB892] to-green-200 rounded-full opacity-20 animate-pulse -z-10"></div>
            
            <div className="flex justify-between items-center mb-8">
                <div className="animate-slide-in-left">
                    <h2 className="text-3xl font-bold text-gray-800">My Dashboard</h2>
                    <p className="text-gray-500">Welcome back, {user?.name}</p>
                </div>
                <div className="flex gap-3 animate-slide-in-right">
                    <Link to="/profile" className="btn-secondary flex items-center gap-2 transform hover:scale-105 transition-transform duration-200">
                        <FaUser /> My Profile
                    </Link>
                    <Link to="/apply-loan" className="btn-primary flex items-center gap-2 transform hover:scale-105 transition-transform duration-200 bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary">
                        <FaPlus /> Apply New Loan
                    </Link>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-white to-[#DDB892]/20 p-6 rounded-xl shadow-lg border-l-4 border-primary transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                    <div className="text-gray-500 text-sm font-medium">Total Applications</div>
                    <div className="text-3xl font-bold text-gray-800 mt-2 animate-pulse">{stats.total}</div>
                </div>
                <div className="bg-gradient-to-br from-white to-yellow-50 p-6 rounded-xl shadow-lg border-l-4 border-yellow-500 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                    <div className="text-gray-500 text-sm font-medium">Pending</div>
                    <div className="text-3xl font-bold text-yellow-600 mt-2 animate-bounce">{stats.pending}</div>
                </div>
                <div className="bg-gradient-to-br from-white to-green-50 p-6 rounded-xl shadow-lg border-l-4 border-green-500 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                    <div className="text-gray-500 text-sm font-medium">Approved</div>
                    <div className="text-3xl font-bold text-green-600 mt-2 animate-pulse">{stats.approved}</div>
                </div>
                <div className="bg-gradient-to-br from-white to-orange-50 p-6 rounded-xl shadow-lg border-l-4 border-orange-500 transform hover:scale-105 transition-all duration-300 hover:shadow-xl">
                    <div className="text-gray-500 text-sm font-medium">Total Requested</div>
                    <div className="text-3xl font-bold text-orange-600 mt-2 animate-pulse">{stats.totalAmount.toLocaleString()}</div>
                </div>
            </div>

            <div className="bg-gradient-to-r from-white to-gray-50 rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-700">Recent Applications</h3>
                </div>
                {loans.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        You haven't applied for any loans yet.
                        <div className="mt-4">
                            <Link to="/apply-loan" className="text-primary font-semibold hover:underline">Start your first application</Link>
                        </div>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenure</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {loans.map((loan) => (
                                    <tr key={loan._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#{loan._id.slice(-6).toUpperCase()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">{loan.loanAmount.toLocaleString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{loan.loanTenure} months</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(loan.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(loan.status)}`}>
                                                {loan.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <Link to={`/loan/${loan._id}`} className="text-primary hover:text-indigo-900 font-medium">View Details</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
