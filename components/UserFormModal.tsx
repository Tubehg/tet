import React, { useState } from 'react';
import { User } from '../types';

interface UserFormModalProps {
  user: User | null; // null for adding new user
  onClose: () => void;
  onSave: (user: User | Omit<User, 'stt'>) => void;
}

const UserFormModal: React.FC<UserFormModalProps> = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    ten_nhan_vien: user?.ten_nhan_vien || '',
    chuc_vu: user?.chuc_vu || '',
    bo_phan: user?.bo_phan || '',
    email: user?.email || '',
    tai_khoan: user?.tai_khoan || '',
    phan_quyen: user?.phan_quyen || 'user',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const isEditing = user !== null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isEditing || formData.password) {
        if (formData.password !== formData.confirmPassword) {
            setError('Mật khẩu không khớp.');
            return;
        }
        if (formData.password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            return;
        }
    }

    const userData = {
        ten_nhan_vien: formData.ten_nhan_vien,
        chuc_vu: formData.chuc_vu,
        bo_phan: formData.bo_phan,
        so_dien_thoai: null, // Not in form
        email: formData.email,
        tai_khoan: formData.tai_khoan,
        phan_quyen: formData.phan_quyen as 'admin' | 'user',
        password: formData.password || user?.password || '',
    };
    
    if (isEditing) {
        onSave({ ...user, ...userData });
    } else {
        onSave(userData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{isEditing ? `Sửa thông tin: ${user.ten_nhan_vien}` : 'Thêm người dùng mới'}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tên nhân viên</label>
                    <input type="text" name="ten_nhan_vien" value={formData.ten_nhan_vien} onChange={handleChange} required className="mt-1 input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tài khoản</label>
                    <input type="text" name="tai_khoan" value={formData.tai_khoan} onChange={handleChange} required disabled={isEditing} className="mt-1 input-style disabled:opacity-50" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chức vụ</label>
                    <input type="text" name="chuc_vu" value={formData.chuc_vu} onChange={handleChange} required className="mt-1 input-style" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bộ phận</label>
                    <input type="text" name="bo_phan" value={formData.bo_phan} onChange={handleChange} required className="mt-1 input-style" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phân quyền</label>
                    <select name="phan_quyen" value={formData.phan_quyen} onChange={handleChange} className="mt-1 input-style">
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>
            </div>
            <hr className="dark:border-gray-600"/>
             <div>
                <h3 className="text-md font-semibold text-gray-800 dark:text-gray-200">{isEditing ? 'Đặt lại mật khẩu (để trống nếu không đổi)' : 'Mật khẩu'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mật khẩu mới</label>
                        <input type="password" name="password" value={formData.password} onChange={handleChange} required={!isEditing} className="mt-1 input-style" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Xác nhận mật khẩu</label>
                        <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required={!isEditing} className="mt-1 input-style" />
                    </div>
                </div>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500">Hủy</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Lưu thay đổi</button>
          </div>
        </form>
        <style>{`.input-style { display: block; width: 100%; padding: 0.5rem 0.75rem; background-color: white; border: 1px solid #D1D5DB; border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); } .dark .input-style { background-color: #374151; border-color: #4B5563; color: white; }`}</style>
      </div>
    </div>
  );
};

export default UserFormModal;
