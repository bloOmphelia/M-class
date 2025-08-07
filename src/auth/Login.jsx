import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import FormLogin from '../components/FormLogin';
import LoginImage from '../assets/images/lgn.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Login = () => {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleLogin = async ({ email, password }) => {
    setError('');
    setIsLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    if (profileError) {
      setError(profileError.message);
      setIsLoading(false);
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', profile.role);

    setIsLoading(false);

    if (profile.role === 'guru') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
      <div className="flex items-center justify-center px-6 py-12 relative">
        <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-[#0098AF] to-[#88D6E0] opacity-30 rounded-full blur-xl z-0" />

        <div
          className="bg-white shadow-xl p-6 sm:p-8 rounded-2xl w-full max-w-xs sm:max-w-md relative z-10"
          data-aos="fade-up"
        >
          <FormLogin onSubmit={handleLogin} error={error} isLoading={isLoading} />
        </div>
      </div>

      <div className="hidden md:flex items-center justify-center">
        <img
          data-aos="fade-up"
          data-aos-duration="1000"
          src={LoginImage}
          alt="Login"
          className="w-[500px] h-auto object-contain rounded-3xl"
        />
      </div>
    </div>
  );
};

export default Login;
