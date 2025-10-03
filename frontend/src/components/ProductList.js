import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../App'; // Nhập URL API cơ sở

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      // Gọi API: GET /api/products
      const response = await axios.get(`${API_BASE_URL}/api/products`); 
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Lỗi khi lấy danh sách sản phẩm:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
      try {
        // Gọi API: DELETE /api/products/:id
        await axios.delete(`${API_BASE_URL}/api/products/${id}`);
        // Cập nhật lại danh sách sản phẩm sau khi xóa thành công
        fetchProducts(); 
      } catch (error) {
        console.error('Lỗi khi xóa sản phẩm:', error);
      }
    }
  };

  if (loading) {
    return <div className="text-center">Đang tải sản phẩm...</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Danh Sách Sản Phẩm</h2>
      <div className="row">
        {products.length === 0 ? (
          <div className="col-12 alert alert-info">Chưa có sản phẩm nào.</div>
        ) : (
          products.map((product) => (
            <div key={product._id || product.id} className="col-md-4 mb-4">
              <div className="card h-100">
                {product.image && (
                  <img 
                    src={product.image} 
                    className="card-img-top" 
                    alt={product.name} 
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">
                    Giá: ${product.price.toFixed(2)}
                  </p>
                  <div className="d-flex justify-content-between">
                    <Link 
                      to={`/products/${product._id || product.id}`} 
                      className="btn btn-info btn-sm"
                    >
                      Chi tiết
                    </Link>
                    <Link 
                      to={`/products/edit/${product._id || product.id}`} 
                      className="btn btn-warning btn-sm"
                    >
                      Sửa
                    </Link>
                    <button 
                      onClick={() => handleDelete(product._id || product.id)} 
                      className="btn btn-danger btn-sm"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;