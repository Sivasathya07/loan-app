
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh] relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#DDB892] via-white to-orange-50 -z-20"></div>
            <div className="fixed inset-0 opacity-10 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23DDB892" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed top-20 right-20 w-64 h-64 bg-gradient-to-r from-[#DDB892] to-orange-200 rounded-full opacity-20 animate-pulse -z-10"></div>
            
            <div className="bg-gradient-to-br from-white to-[#DDB892]/20 p-8 rounded-lg shadow-2xl w-full max-w-md transform hover:scale-105 transition-transform duration-300">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 animate-fade-in">Login to Your Account</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            className="input-field"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full btn-primary mt-2 bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary transform hover:scale-105 transition-all duration-200">
                        Login
                    </button>
                    <p className="text-center text-gray-500 text-sm mt-4">
                        Don't have an account? <a href="/register" className="text-primary hover:underline">Register</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
