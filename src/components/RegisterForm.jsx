import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RegisterForm = ({ onSubmit, isLoading, error, success }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-[#082846]">Create an Account</h2>
        <p className="text-sm text-[#017f9b]">Register to get started</p>
      </div>

      {error && <p className="text-[#e74d27] text-center mb-4 text-sm">{error}</p>}
      {success && <p className="text-green-500 text-center mb-4 text-sm">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-[#082846] block mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-[#b7e5eb] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0098af]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="text-sm text-[#082846] block mb-1">Password</label>
          <input
            type="password"
            className="w-full border border-[#b7e5eb] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0098af]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className={`w-full flex items-center justify-center gap-2 bg-[#0098af] hover:bg-[#017f9b] text-white py-3 rounded-lg text-sm font-semibold ${
            isLoading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
          disabled={isLoading}
        >
          {isLoading && (
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          )}
          {isLoading ? 'Registering...' : 'Register'}
        </button>

        <div className="text-sm text-center text-[#017f9b] mt-4">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[#e74d27] font-medium hover:underline">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
