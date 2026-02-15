
import React, { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import api from '../utils/api';

const UserProfile = () => {
    const { user, updateProfile, logout } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user, isEditing]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            const { data } = await api.put('/auth/profile', {
                name,
                email,
                password: password || undefined
            });
            updateProfile(data);
            setMessage('Profile Updated Successfully');
            setIsEditing(false);
            setPassword('');
            setConfirmPassword('');
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed');
        }
    };

    return (
        <div className="container mx-auto max-w-2xl py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-primary hover:underline font-medium"
                    >
                        Edit Profile
                    </button>
                )}
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-primary/10 p-8 flex items-center gap-6">
                    <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center text-4xl font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
                        <p className="text-gray-600">{user?.role === 'admin' ? 'Administrator' : 'Loan Applicant'}</p>
                    </div>
                </div>

                <div className="p-8">
                    {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</div>}
                    {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

                    {isEditing ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input
                                    type="text"
                                    className="input-field mt-1"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    type="email"
                                    className="input-field mt-1"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">New Password (leave blank to keep current)</label>
                                <input
                                    type="password"
                                    className="input-field mt-1"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                                <input
                                    type="password"
                                    className="input-field mt-1"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button type="submit" className="btn-primary">Save Changes</button>
                                <button
                                    type="button"
                                    onClick={() => { setIsEditing(false); setError(''); }}
                                    className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Email Address</label>
                                <div className="text-lg text-gray-900 border-b border-gray-100 pb-2">{user?.email}</div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-500 mb-1">Account ID</label>
                                <div className="text-lg text-gray-900 border-b border-gray-100 pb-2">{user?._id}</div>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <button onClick={logout} className="w-full text-red-600 hover:bg-red-50 py-2 rounded transition font-medium">
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
