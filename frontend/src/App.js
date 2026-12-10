import React, { lazy, Suspense } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "./context/I18nContext";
import Home from "./pages/Home";

const Admin = lazy(() => import("./pages/Admin"));

function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="App min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </I18nProvider>
  );
}

export default App;
