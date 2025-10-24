import { useState } from "react";
import "./App.css";

import Login from "/src/components/Login.jsx";
import Registration from "/src/Registration.jsx"; 
import Dashboard from "../Dashboard";
import Forgot from "../Forgot";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <Router> 
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Forgot" element={<Forgot />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
