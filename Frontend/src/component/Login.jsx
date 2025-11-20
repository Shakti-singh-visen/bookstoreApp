import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from "react-hook-form";

function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  // Handler for login form submit
  const onSubmit = (data) => {
    console.log(data); // Add auth logic here if needed
    document.getElementById("my_modal_3").close(); // Close modal (if used)
    navigate('/'); // Navigate to home
  };

  // Handler for cross button
  const handleClose = () => {
    document.getElementById("my_modal_3").close();
    navigate('/');
  };

  return (
    <div>
      <dialog id="my_modal_3" className="modal" >
        <div className="modal-box">
          <button
            type="button"
            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
            aria-label="Close"
            onClick={handleClose}
          >✕</button>

          <h3 className="font-bold text-lg mb-4">Login</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mt-4 space-y-2">
              <span>Email</span><br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
              {errors.email && <span className="text-red-500 block">This field is required</span>}
            </div>
            <div className="mt-4 space-y-2">
              <span>Password</span><br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-80 px-3 py-1 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
              {errors.password && <span className="text-red-500 block">This field is required</span>}
            </div>
            <div className="flex justify-around mt-4 items-center">
              <button
                type="submit"
                className="bg-pink-600 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-300"
              >
                Login
              </button>
              <p>
                Not registered?{' '}
                <Link to="/signup" className="underline text-blue-500 cursor-pointer">
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
