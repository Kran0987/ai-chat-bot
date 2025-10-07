import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, resetPassword } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSendOTP = async (e) => {
    e.preventDefault();
    const res = await dispatch(forgotPassword({ email }));
    if (res.meta.requestStatus === 'fulfilled') setStep(2);
  };

  const handleReset = async (e) => {
    e.preventDefault();
    const res = await dispatch(resetPassword({ email, otp, newPassword }));
    if (res.meta.requestStatus === 'fulfilled') navigate('/login');
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
      {step === 1 ? (
        <form onSubmit={handleSendOTP} className="bg-gray-800 p-8 rounded-lg w-96">
          <h2 className="text-2xl font-semibold mb-4 text-center">Forgot Password</h2>
          <input type="email" placeholder="Email" className="w-full p-2 mb-4 bg-gray-700 rounded"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit" className="bg-blue-500 w-full py-2 rounded hover:bg-blue-600">
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
          {error && <p className="text-red-400 mt-2">{error}</p>}
        </form>
      ) : (
        <form onSubmit={handleReset} className="bg-gray-800 p-8 rounded-lg w-96">
          <h2 className="text-2xl font-semibold mb-4 text-center">Reset Password</h2>
          <input type="text" placeholder="OTP" className="w-full p-2 mb-4 bg-gray-700 rounded"
            value={otp} onChange={(e) => setOtp(e.target.value)} required />
          <input type="password" placeholder="New Password" className="w-full p-2 mb-4 bg-gray-700 rounded"
            value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          <button type="submit" className="bg-blue-500 w-full py-2 rounded hover:bg-blue-600">
            {loading ? "Resetting..." : "Reset Password"}
          </button>
          {error && <p className="text-red-400 mt-2">{error}</p>}
        </form>
      )}
    </div>
  );
}
