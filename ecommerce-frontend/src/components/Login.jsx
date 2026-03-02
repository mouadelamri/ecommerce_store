import { useState } from "react";       
import axios from "axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://127.0.0.1:8000/api/login", {
                email: email,
                password: password
            });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            alert("Login successful! .");
            window.location.reload();
        } catch (error) {
            console.error(error);
        alert("login failed , email or password may be incorrect.");
    }
    };
    return (
        <div className="flex flex-col items-center justify-center p-10 bg-white shadow-2xl rounded-3xl border border-gray-200">
            <h2 className="text-3xl font-bold mb-6 text-blue-600">welcome back</h2>
            <form onSubmit={handleSubmit} className="w-full space-y-4">
                <input 
                    type="email" 
                    placeholder="Email" 
                    className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                    Sign In
                </button>
            </form>
        </div>
    );
}

export default Login;