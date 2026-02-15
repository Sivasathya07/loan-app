
import React from 'react';

const Notifications = () => {
    // Mock notifications
    const notifications = [
        {
            id: 1,
            title: "Welcome to LoanApp",
            message: "Thanks for creating an account! Complete your profile to apply for loans faster.",
            date: "2024-01-28",
            read: true
        },
        {
            id: 2,
            title: "Document Verification Pending",
            message: "Your documents for Loan #05CC60 are currently under review.",
            date: "2024-01-30",
            read: false
        }
    ];

    return (
        <div className="container mx-auto max-w-3xl py-10">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Notifications</h1>
                <button className="text-primary hover:underline text-sm">Mark all as read</button>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {notifications.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                        No new notifications.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {notifications.map((notif) => (
                            <div key={notif.id} className={`p-6 hover:bg-gray-50 transition ${!notif.read ? 'bg-blue-50/50' : ''}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={`font-semibold text-lg ${!notif.read ? 'text-primary' : 'text-gray-800'}`}>
                                        {notif.title}
                                        {!notif.read && <span className="ml-2 inline-block w-2 h-2 bg-red-500 rounded-full"></span>}
                                    </h3>
                                    <span className="text-xs text-gray-500">{notif.date}</span>
                                </div>
                                <p className="text-gray-600">{notif.message}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;
