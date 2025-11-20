import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";

export default function Contactus() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmitContact = (data) => {
    console.log('Contact Form Data:', data);
    // Add logic to process contact here (e.g. API call)
    navigate('/'); // Go to home after submit
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900">
      <div className="relative border border-gray-300 shadow-lg p-8 rounded-md bg-gray-800 w-96">
        {/* Cross button: goes back home */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="absolute right-4 top-4 text-2xl text-gray-400 hover:text-white"
          aria-label="Close"
        >
          &times;
        </button>

        <h2 className="font-bold text-3xl text-center mb-6 text-white">Contact Us</h2>
        <form onSubmit={handleSubmit(onSubmitContact)}>
          <label className="block text-white mb-2 font-semibold" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your Name"
            {...register("name", { required: true })}
            className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-4"
          />
          {errors.name && <span className="text-red-500 block mb-2">Name is required</span>}

          <label className="block text-white mb-2 font-semibold" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Your Email"
            {...register("email", { required: true })}
            className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-4"
          />
          {errors.email && <span className="text-red-500 block mb-2">Email is required</span>}

          <label className="block text-white mb-2 font-semibold" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            placeholder="Type your message here..."
            {...register("message", { required: true })}
            className="w-full px-3 py-2 border rounded-md outline-none bg-gray-700 text-white mb-6 h-24 resize-none"
          />
          {errors.message && <span className="text-red-500 block mb-2">Message is required</span>}

          <button
            type="submit"
            className="w-full bg-pink-600 text-white rounded-md px-3 py-2 hover:bg-pink-700 transition mb-4"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}


