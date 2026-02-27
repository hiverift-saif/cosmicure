import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// 1. Global Scroll Logic
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top on every route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth" // "instant" for immediate jump
    });
  }, [pathname]);

  return null;
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* BrowserRouter ke andar hona zaroori hai taaki useLocation kaam kare */}
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)