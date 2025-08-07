import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import RegisterForm from '../components/RegisterForm';
import RegisterImg from '../assets/images/registerimg.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Register = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleRegister = async ({ email, password }) => {
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Email dan password wajib diisi');
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    const userId = data?.user?.id;
    if (!userId) {
      setError('Gagal membuat user');
      return;
    }

    const { error: insertError } = await supabase.from('profiles').insert([
      {
        id: userId,
        email,
        role: 'murid',
      },
    ]);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setSuccess('Registrasi berhasil! Mengarahkan ke login...');
    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
      <div className="hidden md:flex items-center justify-center">
        <img
          data-aos="fade-up"
          data-aos-duration="1000"
          src={RegisterImg}
          alt="register"
          className="w-[500px] h-auto object-contain rounded-3xl"
        />
      </div>

      <div className="flex items-center justify-center px-6 py-12 relative">
        <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] opacity-30 rounded-full blur-xl z-0" />
        <div
          className="bg-white shadow-xl p-6 sm:p-8 rounded-2xl w-full max-w-xs sm:max-w-md relative z-10"
          data-aos="fade-up"
        >
          <RegisterForm onSubmit={handleRegister} error={error} success={success} />
        </div>
      </div>
    </div>
  );
};

export default Register;
