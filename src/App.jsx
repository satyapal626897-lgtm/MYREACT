import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./Component/Pages/Home";
import About from "./Component/Pages/About";
import Services from "./Component/Pages/Services";
import Booking from "./Component/Pages/Booking";
import Signup from "./Component/Pages/Signup";
import Login from "./Component/Pages/Login";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
function App() {
  return (

    <BrowserRouter>
     <Navbar />
    
      <Routes>


        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />


       

      </Routes>
       <Footer/>
    </BrowserRouter>
  );
}
export default App;