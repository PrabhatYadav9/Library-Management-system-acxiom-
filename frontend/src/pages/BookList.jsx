import { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

const BookList = () => {
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState('');
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchBooks();
    }, [search]);

    const fetchBooks = async () => {
        try {
            const response = await api.get(`books/?search=${search}`);
            setBooks(response.data.results || response.data); // Handle pagination or list
        } catch (error) {
            console.error("Error fetching books", error);
        }
    };

    const handleIssue = async (bookId) => {
        try {
            await api.post('transactions/issue/', { book_id: bookId });
            alert("Book issued successfully!");
            fetchBooks(); // Refresh to update availability
        } catch (error) {
            alert(error.response?.data?.error || "Failed to issue book");
        }
    };

    const handleDelete = async (bookId) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await api.delete(`books/${bookId}/`);
            fetchBooks();
        } catch (error) {
            console.error("Error deleting book", error);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Books</h1>
                {user?.role === 'admin' && (
                    <Link to="/books/add" className="bg-green-600 text-white px-4 py-2 rounded">Add Book</Link>
                )}
            </div>

            <input
                type="text"
                placeholder="Search by title, author, category..."
                className="w-full p-2 border rounded mb-6"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.map((book) => (
                    <div key={book.id} className="bg-white p-6 rounded shadow flex flex-col justify-between">
                        <div>
                            <h3 className="text-xl font-bold mb-2">{book.title}</h3>
                            <p className="text-gray-600">Author: {book.author}</p>
                            <p className="text-gray-600">Category: {book.category}</p>
                            <p className={`mt-2 font-bold ${book.available_count > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {book.available_count > 0 ? `Available: ${book.available_count}` : 'Out of Stock'}
                            </p>
                        </div>
                        <div className="mt-4">
                            {user?.role === 'admin' ? (
                                <button
                                    onClick={() => handleDelete(book.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            ) : (
                                <button
                                    onClick={() => handleIssue(book.id)}
                                    disabled={book.available_count === 0}
                                    className={`w-full px-3 py-1 rounded ${book.available_count > 0
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Issue Book
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {books.length === 0 && (
                <p className="text-center text-gray-500 mt-8">No books found.</p>
            )}
        </div>
    );
};

export default BookList;
