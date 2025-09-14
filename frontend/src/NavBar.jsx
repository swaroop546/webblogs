import React from 'react';
const NavBar = () => {
    return (    
        <div className=" flex justify-around h-16 items-center border-1 border-black">
            <div className='flex gap-2'>
           <img src="Screenshot 2025-09-14 165539.png" className='w-8 h-8 rounded-3xl'/>
             <h1 className="text-xl font-bold">WebBlogs</h1>
             </div>
            <div className="flex gap-2 items-center hover:text-blue-500">
            <img src="home (1).png" alt="logo" className="w-6 h-6"/>
            <button>Home</button>
            </div>
            <div className="flex gap-4">
                <button className='text-md font-semibold text-grey-800 cursor-pointer'>Sign in</button>
                <button className= "bg-blue-600 text-white px-4 py-1 rounded-xl cursor-pointer hover:bg-blue-800">Sign up</button>
            </div>
        </div>
    )
}   

export default NavBar;