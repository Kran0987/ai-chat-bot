import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(form));
    if (res.meta.requestStatus === 'fulfilled') navigate('/chat');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-xl shadow-md w-96">
        <h2 className="text-2xl mb-4 text-center font-bold">Sign Up</h2>
        {['name', 'email', 'password'].map((f) => (
          <input
            key={f}
            type={f === 'password' ? 'password' : 'text'}
            placeholder={f}
            className="w-full p-2 mb-3 rounded bg-gray-700"
            onChange={(e) => setForm({ ...form, [f]: e.target.value })}
            required
          />
        ))}
        <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 p-2 rounded">
          {loading ? 'Registering...' : 'Register'}
        </button>
        {error && <p className="text-red-400 mt-2">{error}</p>}
      </form>
    </div>
  );
}
