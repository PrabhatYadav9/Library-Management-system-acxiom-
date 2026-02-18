import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AddBook = () => {
    const navigate = useNavigate();
    const [book, setBook] = useState({
        title: '',
        author: '',
        category: '',
        quantity: 1,
        available_count: 1
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBook(prev => ({
            ...prev,
            [name]: name.includes('quantity') || name.includes('count') ? parseInt(value) : value
        }));
    };

    // Sync available_count with quantity initially
    const handleQuantityChange = (e) => {
        const qty = parseInt(e.target.value);
        setBook(prev => ({
            ...prev,
            quantity: qty,
            available_count: qty
        }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('books/', book);
            navigate('/books');
        } catch (error) {
            console.error("Error adding book", error);
            alert("Failed to add book");
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded shadow">
            <h2 className="text-2xl font-bold mb-6">Add New Book</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700">Title</label>
                    <input type="text" name="title" required className="w-full border p-2 rounded" onChange={handleChange} />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Author</label>
                    <input type="text" name="author" required className="w-full border p-2 rounded" onChange={handleChange} />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700">Category</label>
                    <input type="text" name="category" required className="w-full border p-2 rounded" onChange={handleChange} />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700">Quantity</label>
                    <input type="number" name="quantity" min="1" required className="w-full border p-2 rounded" onChange={handleQuantityChange} value={book.quantity} />
                </div>
                <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Add Book</button>
            </form>
        </div>
    );
};

export default AddBook;
