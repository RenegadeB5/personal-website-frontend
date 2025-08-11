import React from "react";
import './App.css'

import Header from './components/header';
import Footer from './components/footer';
import HomePage from './pages/HomePage';

function App() {

  return (
    
    <React.StrictMode>
      <Header />
      <HomePage />
      <Footer />
    </React.StrictMode>
    
  )
}

export default App
