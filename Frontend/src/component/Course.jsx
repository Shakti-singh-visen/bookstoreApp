import React from 'react'
import list from "../../public/list.json"
import Card from '../component/Card'
import { Link } from 'react-router-dom'
function Course() {
  return (
  
  <>
  <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4 py-8">
  <div className="mt-18 items-center justify-center text-center">
    <h1 className="text-3xl font-bold md:text-4xl">We're delighted to have you <span className="text-pink-500"> Here! :)</span></h1>
  
  <p className=" mt-12">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Porro, assumenda?
     Reprehenderit, illo pariatur? Temporibus laudantium quasi nobis consequatur
      esse ex officiis sed veritatis ducimus, impedit quo ea dolorem nesciunt debitis
       dolore non aspernatur? Aspernatur cum assumenda
     aut quibusdam perspiciatis, optio dicta esse? Eaque tenetur omnis iusto odit.
      Nobis voluptatum reiciendis sunt qui sed tempora consequuntur!</p>
      <Link to="/">  
      <button className=" mt-6 px-4 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 duration-300">Back</button>
      </Link>
      </div>
      <div className="mt-12 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
        {
          list.map((item)=>(
            <Card key={item.id} item={item} />
          ))
        }
      </div>
    </div>
    </>
  )
}
export default Course
