import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landin from "./pages/Landin";
import CustomerDashboard from "./pages/CustomerDashboard";
function App() {
  return (
    <Routes>
      <Route path= "/" element = {<Landin/>}/>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/Cdashboard" element={<CustomerDashboard/>}/>
    </Routes>
  );
}

export default App;
