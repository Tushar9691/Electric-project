import { useState } from 'react'
import './App.css'
import './index.css'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HOME from './Pages/HOME'
import About from  './Pages/About'
import Service from  './Pages/Service'
import Blog from  './Pages/Blog'
import Contact from  './Pages/Contact'
import BookService from  './Pages/BookService'
import Login from './USER/Login'
import Signup from './USER/Signup'
import UserDashboard from './Pages/UserDashboard'
import Enternav from './Components/Enternav'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
function App() {
const userData=localStorage.getItem("userData");
  console.log(userData)
  if (userData){
    return(
     <>
    <Router>
       <Enternav/>
      <Routes>
        <Route path='/' element={<HOME/>}/>   {/* ✅ Default route */}
  <Route path='/home' element={<HOME/>}/>
        {/* <Route path='/home' element={<HOME/>}/> */}
        <Route path='/About' element={<About/>}/>
        <Route path='/Service' element={<Service/>}/>
        <Route path='/Blog' element={<Blog/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/BookService' element={<BookService/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Signup' element={<Signup/>}/>
        <Route path='/UserDashboard' element={<UserDashboard/>}/>


      </Routes>
      <Footer/>
    </Router>
    
     
    </>
  )
}

  return (
    <>
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HOME/>}/>   {/* ✅ Default route */}
  <Route path='/home' element={<HOME/>}/>
        {/* <Route path='/home' element={<HOME/>}/> */}
        <Route path='/About' element={<About/>}/>
        <Route path='/Service' element={<Service/>}/>
        <Route path='/Blog' element={<Blog/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/BookService' element={<BookService/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Signup' element={<Signup/>}/>
          <Route path='/UserDashboard' element={<UserDashboard/>}/>

      </Routes>
      <Footer/>
    </Router>
    
     
    </>
  )
}

export default App
