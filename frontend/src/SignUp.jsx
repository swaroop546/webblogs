function SignUp () {
    return (
    <div className="flex flex-col items-center justify-center pt-5 gap-5 mt-5">
        <h1 className="text-blue-600 font-bold text-4xl ">Join WebBlogs</h1>
        <p className="text-center text-gray-500">Create your account and <br/> start your blogging journey today</p>
        <form className="border w-1/3 flex flex-col gap-5 items-center py-7">
            <div className="w-[90%] gap-2 flex flex-col">
                <p>Full Name</p>
                <input type="text" className="w-full border rounded-xl p-2 "
                    placeholder="Enter Your Full Name"/>
            </div>
             <div className="w-[90%] gap-2 felx flex-col">
                <p>E-mail Address</p>
                <input type="text" className="w-full border rounded-xl p-2"
                    placeholder="Enter Your Email Address"/>
            </div>
             <div className="w-[90%] gap-2 flex flex-col">
                <p>Password</p>
                <input type="text" className="w-full border rounded-xl p-2"
                    placeholder="Enter Your Password"/>
            </div>
             <div className="w-[90%] gap-2 flex flex-col">
                <p>Confirm Password</p>
                <input type="text" className="w-full border rounded-xl p-2"
                    placeholder="Confirm Your Password"/>
            </div>
            <div className="bg-gray-200">
                <input type="checkbox"/>
                <p>I agree to the Terms of Service and Privacy Policy</p>
            </div>
        
                <button className="bg-purple-600 text-white rounded-xl w-[90%]"> Create Account</button>
            
        </form>
        
    </div>
    )
}
export default SignUp;