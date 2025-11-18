import React from 'react';
import { TaskTemplate } from '../types';
import { EditIcon, PlusIcon, TrashIcon } from './icons';

interface TaskTemplateManagementProps {
  templates: TaskTemplate[];
  onEditTemplate: (template: TaskTemplate) => void;
  onAddTemplate: () => void;
  onDeleteTemplate: (id: number) => void;
}

const TaskTemplateManagement: React.FC<TaskTemplateManagementProps> = ({ templates, onEditTemplate, onAddTemplate, onDeleteTemplate }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Quản lý mẫu công việc</h2>
        <button
          onClick={onAddTemplate}
          className="flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-colors"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          Thêm mẫu công việc
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Tên công việc</th>
              <th scope="col" className="px-6 py-3">Nhóm công việc</th>
              <th scope="col" className="px-6 py-3">Tần suất</th>
              <th scope="col" className="px-6 py-3">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {templates.sort((a, b) => a.id - b.id).map(template => (
              <tr key={template.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{template.name}</td>
                <td className="px-6 py-4">{template.group}</td>
                <td className="px-6 py-4">{template.frequency}</td>
                <td className="px-6 py-4 flex items-center space-x-4">
                  <button onClick={() => onEditTemplate(template)} className="flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium">
                    <EditIcon className="w-4 h-4 mr-1" />
                    Sửa
                  </button>
                  <button onClick={() => onDeleteTemplate(template.id)} className="flex items-center text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium">
                    <TrashIcon className="w-4 h-4 mr-1" />
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TaskTemplateManagement;