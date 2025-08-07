import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FormLogin = ({ onSubmit, error, isLoading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h2 className="text-xl font-semibold text-[#082846]">Hello, Welcome Back!</h2>
        <p className="text-sm text-[#017f9b]">Please login to your account</p>
      </div>

      {error && <p className="text-[#e74d27] text-center mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1 text-sm font-medium text-[#082846]">Email</label>
          <input
            type="email"
            className="w-full border border-[#b7e5eb] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0098af]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-[#082846]">Password</label>
          <input
            type="password"
            className="w-full border border-[#b7e5eb] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0098af]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="text-right mt-2">
            <Link to="#" className="text-sm text-[#017f9b] hover:underline">
              Forgot Password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#0098af] hover:bg-[#017f9b] text-white py-3 rounded-lg transition text-sm font-semibold flex justify-center items-center gap-2 disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Loading...
            </>
          ) : (
            'Login'
          )}
        </button>

        <div className="text-sm text-center text-[#017f9b] mt-4">
          Belum punya akun?{' '}
          <Link to="/register" className="text-[#e74d27] font-medium hover:underline">
            Register
          </Link>
        </div>
      </form>
    </div>
  );
};

export default FormLogin;
