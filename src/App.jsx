import React from "react";
import Mainpage from "./Pages/Mainpage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainpage />}></Route>
      </Routes>
    </Router>
  );
};

export default App;
