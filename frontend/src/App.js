import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import ProductForm from './components/ProductForm';

export const API_BASE_URL = 'https://ecom-crud-api.onrender.com'; 

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation /> {/* Thanh điều hướng hiển thị trên mọi trang */}
        <main className="container mt-4">
          <Routes>
            {/* Trang Chủ: Danh sách sản phẩm */}
            <Route path="/" element={<ProductList />} /> 
            
            {/* Trang Chi tiết sản phẩm */}
            <Route path="/products/:id" element={<ProductDetail />} />
            
            {/* Trang Tạo sản phẩm mới */}
            <Route path="/products/new" element={<ProductForm />} />
            
            {/* Trang Cập nhật sản phẩm (dùng lại ProductForm) */}
            <Route path="/products/edit/:id" element={<ProductForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;