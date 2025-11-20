import React from 'react';


import banner from "../../public/banner.jpg";
export default function Banner() {
  return (
<>

      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-32">
          <div className="space-y-8"> {/* reduced from space-y-12 to space-y-8 */}
            <h1 className="font-bold text-4xl">
              Hello, welcome to learn something{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>

            <p className="text-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
              quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <div className="space-y-2"> {/* tightly grouped email + hint + button */}
            <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </g>
  </svg>
  <input
    type="text"
    required
    placeholder="Email"
    pattern="[A-Za-z][A-Za-z0-9\-]*"
    minlength="3"
    maxlength="30"
    title="Only letters, numbers or dash"
  />
</label>
<p className="validator-hint">
  Must be 3 to 30 characters
  <br />containing only letters, numbers or dash
</p> 


              <button className="btn btn-secondary mt-1 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600">
                Get Started
              </button>
            </div>
          </div>
        </div>

  <div className="order-1 md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
  <img
    src={banner}
    alt="Books and Coffee"
    className="w-[350px] h-auto object-contain"
  />
</div>

      </div>
    </>
  );
}