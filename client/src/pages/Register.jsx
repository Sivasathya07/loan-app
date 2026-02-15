
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Submit clicked");
        setLoading(true);
        setError(null);
        try {
            const result = await register(name, email, password);
            setLoading(false);
            if (result.success) {
                navigate('/dashboard');
            } else {
                console.error("Register Error Details:", result);
                setError(result.message);
            }
        } catch (err) {
            setLoading(false);
            setError("Unexpected error occurred");
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh] relative">
            {/* Background Pattern */}
            <div className="fixed inset-0 bg-gradient-to-br from-green-50 via-white to-orange-50 -z-20"></div>
            <div className="fixed inset-0 opacity-8 -z-10" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"%3E%3Cg fill="%23DDB892" fill-opacity="0.4"%3E%3Cpath d="M20 20c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16-16-7.163-16-16zm44 0c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16-16-7.163-16-16z"/%3E%3C/g%3E%3C/svg%3E")'}}></div>
            <div className="fixed bottom-20 left-20 w-64 h-64 bg-gradient-to-r from-green-200 to-orange-200 rounded-full opacity-20 animate-bounce -z-10" style={{animationDuration: '3s'}}></div>
            
            <div className="bg-gradient-to-br from-white to-green-50 p-8 rounded-lg shadow-2xl w-full max-w-md transform hover:scale-105 transition-transform duration-300">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 animate-fade-in">Create New Account</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            className="input-field"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>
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
                    <button type="submit" disabled={loading} className={`w-full btn-primary mt-2 bg-gradient-to-r from-primary to-green-600 hover:from-green-600 hover:to-primary transform hover:scale-105 transition-all duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                    <p className="text-center text-gray-500 text-sm mt-4">
                        Already have an account? <a href="/login" className="text-primary hover:underline">Login</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
