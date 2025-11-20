import React from "react";

function Card({ item }) {
  return (
    <div className="mx-8">
      <div className="rounded-xl  bg-base-100 shadow-lg py-6 px-6 flex flex-col items-center hover:scale-105 duration-300">
        <figure className="mb-4">
          <img src={item.image} alt={item.name} className="w-72 h-48 object-cover rounded-lg" />
        </figure>
        <h2 className="font-bold text-lg flex items-center mb-2">
          {item.name}
          <span className="ml-3 bg-pink-600 text-white text-xs uppercase font-semibold px-2 py-1 rounded">New</span>
        </h2>
        <p className="text-gray-400 text-sm mb-3 text-center leading-relaxed">{item.title}</p>
        <div className="flex gap-3 flex-wrap justify-center mb-2">
          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">Price: ₹{item.price}</span>
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">{item.category}</span>
        </div>
        <div className="flex gap-2 justify-centern">
          <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs">Author</span>
          <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs hover:bg-pink-600 hover:text-white">Buy Now</span>
        </div>
      </div>
    </div>
  );
}



export default Card;