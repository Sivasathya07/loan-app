
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUniversity, FaBell } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-primary text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold flex items-center gap-2">
                    <FaUniversity /> LoanApp
                </Link>

                <div className="hidden md:flex space-x-6">
                    <Link to="/" className="hover:text-gray-200">Home</Link>
                    <Link to="/about" className="hover:text-gray-200">About</Link>
                    <Link to="/loan-types" className="hover:text-gray-200">Loan Types</Link>
                    <Link to="/emi-calculator" className="hover:text-gray-200">EMI Calc</Link>
                    <Link to="/contact" className="hover:text-gray-200">Contact</Link>
                </div>

                <div className="space-x-4 flex items-center">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center gap-4 mr-4">
                                <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
                                <Link to="/notifications" className="hover:text-gray-200" title="Notifications"><FaBell /></Link>
                                <Link to="/support" className="hover:text-gray-200">Support</Link>
                                <Link to="/profile" className="font-medium hover:text-gray-200">| {user.name}</Link>
                            </div>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="hover:text-gray-200 mr-2 text-yellow-300">Admin Panel</Link>
                            )}
                            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-gray-200">Login</Link>
                            <Link to="/register" className="bg-white text-primary px-3 py-1 rounded hover:bg-gray-100">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
