
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import LoanTypes from './pages/LoanTypes';
import Contact from './pages/Contact';
import EMICalculatorPage from './pages/EMICalculatorPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UserProfile from './pages/UserProfile';
import LoanDetails from './pages/LoanDetails';
import Notifications from './pages/Notifications';
import Support from './pages/Support';
import AdminDashboard from './pages/AdminDashboard';
import ApplyLoan from './pages/ApplyLoan';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
                    <Navbar />
                    <div className="container mx-auto p-4">
                        <Routes>
                            {/* Public Routes */}
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/loan-types" element={<LoanTypes />} />
                            <Route path="/contact" element={<Contact />} />
                            <Route path="/emi-calculator" element={<EMICalculatorPage />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />

                            {/* Protected User Routes */}
                            <Route path="/dashboard" element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            } />
                            <Route path="/profile" element={
                                <ProtectedRoute>
                                    <UserProfile />
                                </ProtectedRoute>
                            } />
                            <Route path="/loan/:id" element={
                                <ProtectedRoute>
                                    <LoanDetails />
                                </ProtectedRoute>
                            } />
                            <Route path="/notifications" element={
                                <ProtectedRoute>
                                    <Notifications />
                                </ProtectedRoute>
                            } />
                            <Route path="/support" element={
                                <ProtectedRoute>
                                    <Support />
                                </ProtectedRoute>
                            } />
                            <Route path="/apply-loan" element={
                                <ProtectedRoute>
                                    <ApplyLoan />
                                </ProtectedRoute>
                            } />

                            {/* Protected Admin Routes */}
                            <Route path="/admin" element={
                                <ProtectedRoute adminOnly={true}>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            } />

                            {/* Catch all */}
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </div>
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;
