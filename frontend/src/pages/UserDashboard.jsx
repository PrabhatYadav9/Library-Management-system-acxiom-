import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await api.get('transactions/');
                setTransactions(response.data);
            } catch (error) {
                console.error("Error fetching transactions", error);
            }
        };
        fetchTransactions();
    }, []);

    const activeIssues = transactions.filter(t => t.status === 'issued');

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">My Dashboard</h1>
                <Link to="/books" className="bg-blue-600 text-white px-4 py-2 rounded">Search Books</Link>
            </div>

            <div className="bg-white p-6 rounded shadow mb-8">
                <h2 className="text-xl font-bold mb-4">Active Issues</h2>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Book</th>
                            <th className="p-2">Issue Date</th>
                            <th className="p-2">Due Date</th>
                            <th className="p-2">Fine</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activeIssues.map((t) => (
                            <tr key={t.id} className="border-b">
                                <td className="p-2">{t.book_details.title}</td>
                                <td className="p-2">{new Date(t.issue_date).toLocaleDateString()}</td>
                                <td className="p-2">{t.due_date ? new Date(t.due_date).toLocaleDateString() : '-'}</td>
                                <td className="p-2 text-red-500">${t.fine}</td>
                            </tr>
                        ))}
                        {activeIssues.length === 0 && (
                            <tr>
                                <td colSpan="4" className="p-4 text-center text-gray-500">No books currently issued</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserDashboard;
