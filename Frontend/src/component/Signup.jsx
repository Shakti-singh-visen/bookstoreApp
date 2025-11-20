import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";

export default function AuthPage() {
  const [formType, setFormType] = useState('signup');
  const navigate = useNavigate();

  // Setup react-hook-form for Signup
  const {
    register: registerSignup,
    handleSubmit: handleSubmitSignup,
    formState: { errors: errorsSignup },
  } = useForm();

  // Setup react-hook-form for Login
  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: errorsLogin },
  } = useForm();

  // Signup submit handler
  const onSubmitSignup = (data) => {
    console.log('Signup Data:', data);
    // Add signup logic here
    navigate('/'); // Redirect on successful signup
  };

  // Login submit handler
  const onSubmitLogin = (data) => {
    console.log('Login Data:', data);
    // Add login logic here
    navigate('/'); // Redirect on successful login
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900">
      <div className="relative border border-gray-300 shadow-lg p-8 rounded-md bg-gray-800 w-96">
        {/* Cross button: always goes back home */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="absolute right-4 top-4 text-2xl text-gray-400 hover:text-white"
          aria-label="Close"
        >
          &times;
        </button>

        <h2 className="font-bold text-3xl text-center mb-6 text-white">
          {formType === 'signup' ? 'Signup' : 'Login'}
        </h2>

        {/* Signup Form */}
        {formType === 'signup' && (
          <form onSubmit={handleSubmitSignup(onSubmitSignup)}>
            <label className="block text-white mb-2 font-semibold" htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your fullname"
              {...registerSignup("name", { required: true })}
              className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-4"
            />
            {errorsSignup.name && <span className="text-red-500 block mb-2">Name is required</span>}

            <label className="block text-white mb-2 font-semibold" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...registerSignup("email", { required: true })}
              className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-4"
            />
            {errorsSignup.email && <span className="text-red-500 block mb-2">Email is required</span>}

            <label className="block text-white mb-2 font-semibold" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              {...registerSignup("password", { required: true })}
              className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-6"
            />
            {errorsSignup.password && <span className="text-red-500 block mb-2">Password is required</span>}

            <button
              type="submit"
              className="w-full bg-pink-600 text-white rounded-md px-3 py-2 hover:bg-pink-700 transition mb-4"
            >
              Signup
            </button>
          </form>
        )}

        {/* Login Form */}
        {formType === 'login' && (
          <form onSubmit={handleSubmitLogin(onSubmitLogin)}>
            <label className="block text-white mb-2 font-semibold" htmlFor="email-login">Email</label>
            <input
              id="email-login"
              type="email"
              placeholder="Enter your email"
              {...registerLogin("email", { required: true })}
              className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-4"
            />
            {errorsLogin.email && <span className="text-red-500 block mb-2">Email is required</span>}

            <label className="block text-white mb-2 font-semibold" htmlFor="password-login">Password</label>
            <input
              id="password-login"
              type="password"
              placeholder="Enter your password"
              {...registerLogin("password", { required: true })}
              className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-6"
            />
            {errorsLogin.password && <span className="text-red-500 block mb-2">Password is required</span>}

            <button
              type="submit"
              className="w-full bg-pink-600 text-white rounded-md px-3 py-2 hover:bg-pink-700 transition mb-4"
            >
              Login
            </button>
          </form>
        )}

        {/* Footer: swap Signup/Login */}
        <div className="text-center">
          {formType === 'signup' ? (
            <>
              <span className="text-white">Have account? </span>
              <button
                type="button"
                onClick={() => setFormType('login')}
                className="underline text-blue-400 hover:text-blue-500"
              >
                Login
              </button>
            </>
          ) : (
            <>
              <span className="text-white">Don't have account? </span>
              <button
                type="button"
                onClick={() => setFormType('signup')}
                className="underline text-blue-400 hover:text-blue-500"
              >
                Signup
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
