import { useEffect, useState } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('reports/');
                setStats(response.data);
            } catch (error) {
                console.error("Error fetching stats", error);
            }
        };
        fetchStats();
    }, []);

    if (!stats) return <div>Loading Stats...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-gray-500 text-sm">Total Books</h3>
                    <p className="text-3xl font-bold">{stats.total_books}</p>
                </div>
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-gray-500 text-sm">Books Issued</h3>
                    <p className="text-3xl font-bold">{stats.books_issued}</p>
                </div>
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-gray-500 text-sm">Overdue Books</h3>
                    <p className="text-3xl font-bold text-red-500">{stats.overdue_count}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Overdue Returns</h2>
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">User</th>
                            <th className="p-2">Book</th>
                            <th className="p-2">Due Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.overdue_list.map((item) => (
                            <tr key={item.id} className="border-b">
                                <td className="p-2">{item.user}</td>
                                <td className="p-2">{item.book}</td>
                                <td className="p-2">{new Date(item.due_date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                        {stats.overdue_list.length === 0 && (
                            <tr>
                                <td colSpan="3" className="p-4 text-center text-gray-500">No overdue books</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
