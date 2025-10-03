import React, { useState, useEffect, useCallback} from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { API_BASE_URL } from '../App'; 

function ProductDetail() {
  // Lấy id từ URL
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true); 

  const fetchProductDetail = useCallback(async () => {
    try {
      // Gọi API: GET /api/products/:id
      const response = await axios.get(`${API_BASE_URL}/api/products/${id}`); 
      setProduct(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Lỗi khi lấy chi tiết sản phẩm:', error);
      if (error.response && error.response.status === 404) {
          setProduct(null); // Hiển thị thông báo "Không tìm thấy sản phẩm"
      }
      setLoading(false);
    }
  }, [id]);
  useEffect(() => {
    fetchProductDetail();
  }, [id, fetchProductDetail]);

  if (loading) {
    return <div className="text-center">Đang tải chi tiết sản phẩm...</div>;
  }

  if (!product) {
    return <div className="text-center alert alert-danger">Không tìm thấy sản phẩm.</div>;
  }

  return (
    <div>
      <Link to="/" className="btn btn-secondary mb-3">
        &larr; Quay lại Danh sách
      </Link>
      <div className="card">
        <div className="card-body">
          <h2 className="card-title">{product.name}</h2>
          {product.image && (
            <img 
              src={product.image} 
              alt={product.name} 
              className="img-fluid mb-3" 
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          )}
          <h4 className="text-primary">${product.price.toFixed(2)}</h4>
          <h5>Mô tả:</h5>
          <p className="card-text">{product.description}</p>
          <hr />
          <Link 
            to={`/products/edit/${id}`} 
            className="btn btn-warning"
          >
            Chỉnh sửa sản phẩm
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;