import { useState } from "react";
import axios from "axios";

function Register({ setShowRegister }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            
            const res = await axios.post("http://127.0.0.1:8000/api/register", formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            alert("Compte t-creeya b naja7! 🚀");
            window.location.reload();
        } catch (error) {
            console.error(error.response.data);
            alert("Error: " + JSON.stringify(error.response.data.errors));
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-10 bg-white shadow-2xl rounded-3xl border border-gray-200">
            <h2 className="text-3xl font-bold mb-6 text-green-600">Join E-COMA</h2>
            <form onSubmit={handleSubmit} className="w-full space-y-4">
                <input type="text" placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                
                <input type="email" placeholder="Email" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                
                <input type="password" placeholder="Password" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({...formData, password: e.target.value})} />
                
                <input type="password" placeholder="Confirm Password" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500"
                    onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})} />
                
                <button className="w-full py-4 bg-green-600 text-white font-bold rounded-2xl hover:bg-green-700 transition-all">
                    Create Account
                </button>
            </form>
            <button onClick={() => setShowRegister(false)} className="mt-4 text-blue-600 hover:underline">
                Already have an account? Login
            </button>
        </div>
    );
}

export default Register;