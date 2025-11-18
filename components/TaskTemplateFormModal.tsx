import React, { useState } from 'react';
import { TaskTemplate } from '../types';

interface TaskTemplateFormModalProps {
  template: TaskTemplate | null; // null for adding new
  onClose: () => void;
  onSave: (template: TaskTemplate | Omit<TaskTemplate, 'id'>) => void;
}

const TaskTemplateFormModal: React.FC<TaskTemplateFormModalProps> = ({ template, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: template?.name || '',
    group: template?.group || 'Hàng ngày',
    frequency: template?.frequency || '',
    inspectionDetails: template?.inspectionDetails || '',
    formLink: template?.formLink || '',
  });

  const isEditing = template !== null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      onSave({ ...template, ...formData });
    } else {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{isEditing ? 'Sửa mẫu công việc' : 'Thêm mẫu công việc mới'}</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tên công việc</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="mt-1 input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nhóm công việc</label>
                    <select name="group" value={formData.group} onChange={handleChange} required className="mt-1 input-style">
                        <option value="Hàng ngày">Hàng ngày</option>
                        <option value="Hàng tuần">Hàng tuần</option>
                        <option value="Hàng tháng">Hàng tháng</option>
                    </select>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tần suất</label>
                <input type="text" name="frequency" value={formData.frequency} onChange={handleChange} required className="mt-1 input-style" placeholder="VD: 1 lần/ngày, Thứ 7 hàng tuần, Ngày 15 hằng tháng" />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Tên Form (Google Sheet)</label>
                <input type="text" name="formLink" value={formData.formLink} onChange={handleChange} required className="mt-1 input-style" placeholder="Tên sheet sẽ được tạo khi xuất Excel" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Chi tiết kiểm tra</label>
                <textarea name="inspectionDetails" value={formData.inspectionDetails} onChange={handleChange} required rows={6} className="mt-1 input-style" placeholder="Mỗi mục trên một dòng, ví dụ: 'Tỷ lệ pha:'" />
            </div>
          </div>
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500">Hủy</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Lưu</button>
          </div>
        </form>
        <style>{`.input-style { display: block; width: 100%; padding: 0.5rem 0.75rem; color: black; background-color: white; border: 1px solid #D1D5DB; border-radius: 0.375rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); } .dark .input-style { background-color: #374151; border-color: #4B5563; color: white; }`}</style>
      </div>
    </div>
  );
};

export default TaskTemplateFormModal;