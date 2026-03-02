import { useState } from 'react'
import axios from 'axios'

function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: ''
    })

    const handleRegister = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post('http://127.0.0.1:8000/api/register', formData)
            console.log("Success! Token is:", res.data.token)
            alert("Compte t-creeya! Chof l-Console")
        } catch (err) {
            console.error("Error f l-register:", err.response.data)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded-xl shadow-lg w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Creer Compte</h2>
                <input className="w-full mb-4 p-3 border rounded" type="text" placeholder="Smiya" onChange={e => setFormData({...formData, name: e.target.value})} />
                <input className="w-full mb-4 p-3 border rounded" type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input className="w-full mb-4 p-3 border rounded" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
                <input className="w-full mb-6 p-3 border rounded" type="password" placeholder="Confirm Password" onChange={e => setFormData({...formData, password_confirmation: e.target.value})} />
                <button className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition">S'inscrire</button>
            </form>
        </div>
    )
}

export default Register