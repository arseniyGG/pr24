import { useState } from 'react'
import Home from './pages/Home';
import Menu from './pages/Menu';
import Order from './pages/Order';
import './App.css'
import { Routes, Route } from 'react-router';
import Navigation from './components/Navigation';

export default function App() {
  return (
    <div>
      <h1>Пицца-Экспресс</h1>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/order" element={<Order />} />
      </Routes>
    </div>
  );
}