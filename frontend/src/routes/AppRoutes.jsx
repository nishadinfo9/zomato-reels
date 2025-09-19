import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/user/register" element={<h1>user register</h1>} />
        <Route path="/user/login" element={<h1>user login</h1>} />

        <Route
          path="/food-partner/register"
          element={<h1>food-partner register</h1>}
        />
        <Route
          path="/food-partner/login"
          element={<h1>food-partner login</h1>}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
