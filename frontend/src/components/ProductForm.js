import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
// Sửa lỗi import: Lấy biến từ file App.js
import { API_BASE_URL } from '../App'; 

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const isEditMode = !!id; 

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '', 
    image: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Định nghĩa URL API đầy đủ
  // Vì API_BASE_URL chỉ là gốc, ta thêm /api/products vào
  const FULL_API_URL = `${API_BASE_URL}/api/products`; 

  // Nếu ở chế độ chỉnh sửa, fetch dữ liệu sản phẩm hiện tại
  useEffect(() => {
    if (isEditMode) {
      const fetchProduct = async () => {
        setLoading(true);
        try {
          // Lấy chi tiết sản phẩm: GET /api/products/:id
          const response = await axios.get(`${FULL_API_URL}/${id}`); 
          setFormData({
            name: response.data.name,
            description: response.data.description,
            price: response.data.price.toString(), 
            image: response.data.image || '',
          });
          setLoading(false);
        } catch (err) {
          console.error("Lỗi khi tải dữ liệu chỉnh sửa:", err);
          setError('Không thể tải dữ liệu sản phẩm để chỉnh sửa.');
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [isEditMode, id, FULL_API_URL]); // Thêm FULL_API_URL vào dependency list

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // XỬ LÝ LỖI GIÁ (PRICE): Loại bỏ dấu phân cách hàng nghìn và chuyển sang số
    const cleanedPrice = formData.price.toString().replace(/[,.]/g, ''); 
    const finalPrice = parseFloat(cleanedPrice);

    // Dữ liệu gửi đi
    const productData = {
      name: formData.name,
      description: formData.description,
      price: finalPrice, 
      image: formData.image,
    };
    
    // Kiểm tra validation cơ bản
    if (isNaN(finalPrice) || finalPrice <= 0 || !productData.name || !productData.description) {
        setError('Vui lòng nhập Tên, Mô tả và Giá (phải là số dương) hợp lệ.');
        setLoading(false);
        return;
    }

    try {
      if (isEditMode) {
        // CHẾ ĐỘ CẬP NHẬT (PUT /api/products/:id)
        await axios.put(`${FULL_API_URL}/${id}`, productData); 
        alert('Cập nhật sản phẩm thành công!');
      } else {
        // CHẾ ĐỘ TẠO MỚI (POST /api/products)
        await axios.post(FULL_API_URL, productData); 
        alert('Tạo sản phẩm mới thành công!');
      }
      navigate('/'); // Điều hướng về trang danh sách
    } catch (err) {
      console.error('Lỗi khi gửi form:', err.response?.data || err.message);
      const errorMessage = err.response?.data?.message || 'Đã xảy ra lỗi khi lưu sản phẩm. Vui lòng kiểm tra lại thông tin.';
      setError(errorMessage); 
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return <div className="text-center">Đang tải dữ liệu để chỉnh sửa...</div>;
  }

  return (
    <div className="col-md-8 mx-auto">
      <h2 className="mb-4">
        {isEditMode ? 'Chỉnh Sửa Sản Phẩm' : 'Tạo Sản Phẩm Mới'}
      </h2>
      
      {error && <div className="alert alert-danger" style={{ color: 'white', background: '#dc3545', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        
        {/* Trường Tên Sản Phẩm */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Tên Sản Phẩm *</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Trường Giá (Đã đổi sang type="text" để dễ xử lý) */}
        <div className="mb-3">
          <label htmlFor="price" className="form-label">Giá *</label>
          <input
            type="text" 
            className="form-control"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Nhập số, không dùng dấu phân cách hàng nghìn (ví dụ: 30000)"
          />
        </div>

        {/* Trường Mô tả */}
        <div className="mb-3">
          <label htmlFor="description" className="form-label">Mô Tả *</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* Trường URL Hình ảnh */}
        <div className="mb-3">
          <label htmlFor="image" className="form-label">URL Hình Ảnh (Tùy chọn)</label>
          <input
            type="url"
            className="form-control"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
          style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
        >
          {loading ? 'Đang xử lý...' : isEditMode ? 'Cập Nhật' : 'Tạo Sản Phẩm'}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;