import React from 'react'
import { useNavigate,useLocation } from 'react-router-dom'
import Login from '../USER/Login'   // ✅ correct path

// const UserDashboard = () => {
//   const navigate = useNavigate();
//   const userData = JSON.parse(localStorage.getItem("userData")); // ✅ from localStorage
//   const vid1 = "https://res.cloudinary.com/dt9uy1xsy/video/upload/v1723985333/samples/dance-2.mp4";

//   const handleLogout = () => {
//     localStorage.removeItem("userData");
//     navigate('/Login');
//   };

//   // Agar user login nahi hai to Login page dikhado
//   if (!userData) {
//     return <Login />;
//   }

//   return (
//     <>
//       <h1>Yaha entertainment hoga</h1>

//       <video 
//         width="640" 
//         height="360" 
//         controls 
//         autoPlay 
//         muted 
//         loop
//       >
//         <source src={vid1} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       <button onClick={handleLogout}>Logout</button>
//     </>
//   )
// }

// export default UserDashboard
 
// import React from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'
// import UserLogin from './UserLogin'


const UserDashboard = () => {
  const location = useLocation();
  const userData = location.state || null;
  const navigate = useNavigate();
const vid1="https://res.cloudinary.com/dt9uy1xsy/video/upload/v1723985333/samples/dance-2.mp4"
  const handlelogout = () => {
    navigate('/Login');
    localStorage.removeItem("userData")
  }

  if (!userData) {
    return <Login />;
  }

  return (
    <>
      
      <h1>yaha entertainment hoga</h1>

      
      <video 
        width="640" 
        height="360" 
        controls 
        autoPlay 
        muted 
        loop
      >
        <source src={vid1} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <button onClick={handlelogout}>Logout</button>
    </>
  )
}

export default UserDashboard
