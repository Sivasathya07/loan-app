
import React, { useEffect, useState } from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import DynamicIcon from '../components/DynamicIcon';
import api from '../utils/api';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [loans, setLoans] = useState([]);
    const [users, setUsers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [config, setConfig] = useState({ interestRate: 12, maxLoanAmount: 50000 });
    const [loading, setLoading] = useState(false);
    const [editingPlan, setEditingPlan] = useState(null); // For modal/form

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const loansRes = await api.get('/loans');
            setLoans(loansRes.data);

            const usersRes = await api.get('/admin/users');
            setUsers(usersRes.data);

            const plansRes = await api.get('/loans/plans');
            setPlans(plansRes.data);

            const configRes = await api.get('/admin/config');
            setConfig(configRes.data);
        } catch (error) {
            console.error("Error fetching admin data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await api.put(`/loans/${id}/status`, { status });
            // Optimistic update or refetch
            const updatedLoans = loans.map(l => l._id === id ? { ...l, status } : l);
            setLoans(updatedLoans);
        } catch (error) {
            alert("Failed to update status");
        }
    };

    const handleBlockUser = async (id) => {
        try {
            const { data } = await api.put(`/admin/users/${id}/block`);
            const updatedUsers = users.map(u => u._id === id ? { ...u, isBlocked: data.isBlocked } : u);
            setUsers(updatedUsers);
        } catch (error) {
            alert("Failed to update user status");
        }
    };

    const handleConfigUpdate = async (e) => {
        e.preventDefault();
        try {
            await api.put('/admin/config', config);
            alert("Rules updated successfully!");
        } catch (error) {
            alert("Failed to update rules");
        }
    };

    const handleDeletePlan = async (id) => {
        if (window.confirm("Are you sure you want to delete this plan?")) {
            try {
                await api.delete(`/admin/plans/${id}`);
                setPlans(plans.filter(p => p._id !== id));
            } catch (error) {
                console.error("Error deleting plan", error);
                alert("Failed to delete plan");
            }
        }
    };

    const handleSavePlan = async (e) => {
        e.preventDefault();
        try {
            const planData = {
                ...editingPlan,
                details: editingPlan.detailsString.split('\n').filter(line => line.trim() !== '')
            };
            delete planData.detailsString;

            if (editingPlan._id) {
                // Update
                const res = await api.put(`/admin/plans/${editingPlan._id}`, planData);
                setPlans(plans.map(p => p._id === editingPlan._id ? res.data : p));
            } else {
                // Create
                const res = await api.post('/admin/plans', planData);
                setPlans([...plans, res.data]);
            }
            setEditingPlan(null); // Close form
        } catch (error) {
            console.error("Error saving plan", error);
            alert("Failed to save plan");
        }
    };

    const openPlanModal = (plan = { title: '', icon: 'FaDollarSign', desc: '', details: [], interestRate: '', maxAmount: '', tenure: '' }) => {
        // details should be array, but for form maybe string separated by comma?
        // Let's handle details as newline separated string in form, convert to array on submit
        // But for now let's just use JSON or simple text inputs
        setEditingPlan({ ...plan, detailsString: plan.details ? plan.details.join('\n') : '' });
    };

    const stats = {
        totalLoans: loans.length,
        pendingLoans: loans.filter(l => l.status === 'Submitted' || l.status === 'Under Review').length,
        activeUsers: users.length,
        blockedUsers: users.filter(u => u.isBlocked).length
    };

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

            {/* Navigation Tabs */}
            <div className="flex space-x-4 border-b mb-8 overflow-x-auto">
                {['Overview', 'Applications', 'Users', 'Plans', 'Settings'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.toLowerCase())}
                        className={`py-2 px-4 font-medium transition whitespace-nowrap ${activeTab === tab.toLowerCase()
                            ? 'border-b-2 border-primary text-primary'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {loading && <div className="text-center py-10">Loading data...</div>}

            {!loading && activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500">
                        <div className="text-gray-500">Total Applications</div>
                        <div className="text-3xl font-bold">{stats.totalLoans}</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500">
                        <div className="text-gray-500">Pending Review</div>
                        <div className="text-3xl font-bold">{stats.pendingLoans}</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500">
                        <div className="text-gray-500">Registered Users</div>
                        <div className="text-3xl font-bold">{stats.activeUsers}</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-red-500">
                        <div className="text-gray-500">Blocked Users</div>
                        <div className="text-3xl font-bold">{stats.blockedUsers}</div>
                    </div>
                </div>
            )}

            {!loading && activeTab === 'applications' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicant</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loans.map((loan) => (
                                <tr key={loan._id}>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">{loan.fullName}</div>
                                        <div className="text-sm text-gray-500">{loan.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {loan.loanAmount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${loan.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                            loan.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {loan.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 space-x-2">
                                        <button onClick={() => handleStatusUpdate(loan._id, 'Approved')} className="text-green-600 hover:text-green-900 text-sm font-medium">Approve</button>
                                        <button onClick={() => handleStatusUpdate(loan._id, 'Rejected')} className="text-red-600 hover:text-red-900 text-sm font-medium">Reject</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading && activeTab === 'users' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map((u) => (
                                <tr key={u._id}>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{u.name}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{u.email}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{u.role}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${u.isBlocked ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                            }`}>
                                            {u.isBlocked ? 'Blocked' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {u.role !== 'admin' && (
                                            <button
                                                onClick={() => handleBlockUser(u._id)}
                                                className={`text-sm font-medium ${u.isBlocked ? 'text-green-600' : 'text-red-600'}`}
                                            >
                                                {u.isBlocked ? 'Unblock' : 'Block'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading && activeTab === 'plans' && (
                <div className="space-y-6">
                    <div className="flex justify-end">
                        <button onClick={() => openPlanModal()} className="btn-primary">
                            + Add New Plan
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {plans.map((plan) => (
                            <div key={plan._id} className="bg-white rounded-lg shadow-md p-6 border relative">
                                <div className="absolute top-4 right-4 space-x-2">
                                    <button onClick={() => openPlanModal(plan)} className="text-blue-500 hover:text-blue-700"><FaEdit /></button>
                                    <button onClick={() => handleDeletePlan(plan._id)} className="text-red-500 hover:text-red-700"><FaTrash /></button>
                                </div>
                                <div className="text-4xl mb-4 text-primary">
                                    <DynamicIcon iconName={plan.icon} size={48} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                                <p className="text-gray-600 mb-4">{plan.desc}</p>
                                <div className="space-y-1 text-sm text-gray-500">
                                    {plan.details && plan.details.map((d, i) => (
                                        <div key={i}>• {d}</div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!loading && activeTab === 'settings' && (
                <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
                    <h3 className="text-xl font-bold mb-6">Global Loan Configuration</h3>
                    <form onSubmit={handleConfigUpdate} className="space-y-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Base Interest Rate (%)</label>
                            <input
                                type="number"
                                step="0.1"
                                className="input-field"
                                value={config.interestRate}
                                onChange={(e) => setConfig({ ...config, interestRate: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">Max Loan Amount</label>
                            <input
                                type="number"
                                className="input-field"
                                value={config.maxLoanAmount}
                                onChange={(e) => setConfig({ ...config, maxLoanAmount: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn-primary">Update Rules</button>
                    </form>
                </div>
            )}

            {/* Edit Plan Modal */}
            {editingPlan && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-4">{editingPlan._id ? 'Edit Plan' : 'Add New Plan'}</h2>
                        <form onSubmit={handleSavePlan} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field mt-1"
                                    value={editingPlan.title}
                                    onChange={e => setEditingPlan({ ...editingPlan, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Icon (React Icon Name)</label>
                                <input
                                    type="text"
                                    className="input-field mt-1"
                                    value={editingPlan.icon}
                                    onChange={e => setEditingPlan({ ...editingPlan, icon: e.target.value })}
                                    placeholder="e.g., FaDollarSign, FaHome, FaCar"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    required
                                    className="input-field mt-1"
                                    rows="2"
                                    value={editingPlan.desc}
                                    onChange={e => setEditingPlan({ ...editingPlan, desc: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Details (One per line)</label>
                                <textarea
                                    className="input-field mt-1"
                                    rows="4"
                                    value={editingPlan.detailsString}
                                    onChange={e => setEditingPlan({ ...editingPlan, detailsString: e.target.value })}
                                    placeholder="Up to $50,000&#10;12-60 months tenure&#10;Interest from 10.5%"
                                />
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setEditingPlan(null)}
                                    className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Save Plan
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
