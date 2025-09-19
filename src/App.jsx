import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Assets from "./pages/Assets";
// import Users from "./pages/Users";
// import Audits from "./pages/Audits";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  // return (
  //   <BrowserRouter>
  //     <Routes>
  //       {/* <Route path="/" element={<Dashboard />} /> */}
  //       {/* <Route path="/assets" element={<Assets />} />
  //       <Route path="/users" element={<Users />} />
  //       <Route path="/audits" element={<Audits />} />
  //       <Route path="*" element={<Navigate to="/" />} /> */}
  //     </Routes>
  //   </BrowserRouter>
  // );
}
