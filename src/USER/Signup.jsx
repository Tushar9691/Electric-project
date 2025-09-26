import React, { useState } from 'react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom' 
import{toast} from 'react-toastify';
const Signup = () => {
let navigate=useNavigate();
const API_URL='http://localhost:3006/user'
let [userData, SetUserData]=useState({
  name:"",
  email:"",
  mobile:"",
  password:""
})

const handlechange=(e)=>{
  const{name,value}=e.target;
   SetUserData((prev)=>(
    {...prev,
      [name]:value
    }
  ))

}


const SaveData=async(e)=>{
        e.preventDefault();
        try {
            let res=await axios.get(API_URL);
            let response=res.data;
            if(response.find((u)=>u.email===userData.email))
            {
              //alert("email exist")
              toast.info("Email already in use",{
                position:"top-center",
                theme:"dark"
              })
              navigate('/login')
              return
            }
            await axios.post(API_URL,userData);
            toast.success("Signup successfully",{
                position:"top-center",
                theme:"dark"
              })
              navigate('/Login ')
        } 
        
        catch (error) {
            console.log(error)
        }
    }
// const [GetData,SetData]=useState([]);
//     const fetchdata=async()=>{
//         try {
//             let res=await axios.get(API_URL);
//             SetData(res.data)
            
//         } catch (error) {
//             console.log(error)
//         }

//     }
//     useEffect(()=>{fetchdata()},[])

// const handlesignup=async(e)=>{
//   e.preventDefault();




//   try {
//     await axios.post(API_URL,userdata);
//     navigate("/Home")

//     // es se data dircate sumit hoga but superdashboard page open nhi hoga
//   // alert("Data successfully submitted!");      
//   //   setuserdata({ name: "", email: "", password: "", mobile: "" });
    
//   } catch (error) {
//     console.log("url band hai")
//   }
// }


  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Create Account
        </h2>

        <form action="#" method="POST" className="space-y-5" >
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Enter your name"
              value={userData.name}
              onChange={handlechange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="Enter your email"
              value={userData.email}
              onChange={handlechange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              placeholder="Create a password"
              value={userData.password}
              onChange={handlechange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirm-password" className="block text-gray-600 mb-1">
              Mobile
            </label>
            <input
              type="mobile"
              id="mobile"
              name="mobile"
              required
              placeholder="enter your mobile"
              value={userData.mobile}
              onChange={handlechange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
             onClick={SaveData}

             className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition duration-200"
          >
            Sign Up
          </button>

          {/* Login Redirect */}
          <p className="text-center text-sm mt-4">
            Already have an account?{' '}
            <a href="/login" className="text-blue-500 hover:underline">
              Login here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
