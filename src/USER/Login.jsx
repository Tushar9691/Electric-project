import React, { useState } from 'react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom' 
import{toast} from 'react-toastify';
const Login = () => {
  let navigate=useNavigate();
  const API_URL='http://localhost:3006/user'
  const [LoginuserData,SetLoginuserData]=useState({
    email:"",
    password:""
    
  })
const handlechange=(e)=>{
  const{name,value}=e.target;
   SetLoginuserData((prev)=>(
    {...prev,
      [name]:value
    }
  ))

}

const LoginUser = async (e) => {
  e.preventDefault();
  try {
    let req = await axios.get(API_URL, {
      params: {
        email: LoginuserData.email,
        password: LoginuserData.password
      }
    });
    let res = req.data;
if(res.length==1){
      toast.success("Login successfully",{position:'top-center',theme:'dark'})
      navigate("/home",{state:res});
      localStorage.setItem("userData",JSON.stringify(res))
      return;
    }
    toast.warning("Invalid email or password",{position:'top-center',theme:'dark'})
    
  } catch (error) {
    console.log(error)
  }
  
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form action="#" method="POST" className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block mb-1 text-gray-600" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={LoginuserData.email}
              onChange={handlechange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Enter your email"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block mb-1 text-gray-600" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={LoginuserData.password}
              onChange={handlechange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Enter your password"
            />
          </div>

          {/* Remember Me + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <a href="#" className="text-blue-500 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
              onClick={ LoginUser}
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-200"
          >
            Login
          </button>

          {/* Signup Redirect */}
          <p className="text-center text-sm mt-4">
            Don't have an account?{' '}
            <a href="/signup" className="text-blue-500 hover:underline">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
