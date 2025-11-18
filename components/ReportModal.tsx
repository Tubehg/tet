import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Task, Report } from '../types';
import { generateReportWithAI } from '../services/geminiService';
import { SparklesIcon } from './icons';

interface ReportModalProps {
  task: Task;
  onClose: () => void;
  onSubmit: (report: Omit<Report, 'id' | 'completedAt'>) => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ task, onClose, onSubmit }) => {
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState<string | undefined>(undefined);
  const [isGenerating, setIsGenerating] = useState(false);

  const initialInspectionData = useMemo(() => {
    return task.inspectionDetails.split('\n').reduce((acc, line) => {
        const [key] = line.split(':');
        if (key) {
            acc[key.trim()] = '';
        }
        return acc;
    }, {} as Record<string, string>);
  }, [task.inspectionDetails]);

  const [inspectionData, setInspectionData] = useState<Record<string, string>>(initialInspectionData);

  const handleInspectionDataChange = (key: string, value: string) => {
    setInspectionData(prev => ({ ...prev, [key]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ notes, imageUrl: image, inspectionData });
  };
  
  const handleGenerateReport = useCallback(async () => {
    setIsGenerating(true);
    try {
        const generatedText = await generateReportWithAI(inspectionData);
        setNotes(generatedText);
    } catch(error) {
        console.error(error);
        setNotes("Không thể tạo báo cáo tự động.");
    } finally {
        setIsGenerating(false);
    }
  }, [inspectionData]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl transform transition-all" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Báo cáo công việc</h2>
          <p className="text-gray-600 dark:text-gray-400">{task.name}</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            <div>
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Nội dung kiểm tra:</h4>
                <div className="space-y-3">
                {task.inspectionDetails.split('\n').map((line, index) => {
                    const parts = line.split(':');
                    const key = parts[0]?.trim();
                    if (!key) return null;
                    return (
                        <div key={index} className="grid grid-cols-2 gap-4 items-center">
                            <label className="text-sm font-medium text-gray-600 dark:text-gray-400 text-right">{key}:</label>
                            <input 
                                type="text"
                                value={inspectionData[key] || ''}
                                onChange={(e) => handleInspectionDataChange(key, e.target.value)}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-sm"
                            />
                        </div>
                    );
                })}
                </div>
            </div>
            <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ghi chú báo cáo</label>
                <div className="mt-1 relative">
                    <textarea
                    id="notes"
                    rows={5}
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700"
                    placeholder="Nhập nội dung báo cáo hoặc dùng AI để tạo..."
                    required
                    />
                    <button
                        type="button"
                        onClick={handleGenerateReport}
                        disabled={isGenerating}
                        className="absolute bottom-2 right-2 flex items-center px-3 py-1.5 text-xs font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 disabled:bg-purple-400 transition-colors"
                        >
                        <SparklesIcon className="w-4 h-4 mr-1" />
                        {isGenerating ? 'Đang tạo...' : 'AI Tạo báo cáo'}
                    </button>
                </div>
            </div>
             <div>
                <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ảnh đính kèm (tùy chọn)</label>
                <input
                    type="file"
                    id="image"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/50 dark:file:text-blue-300 dark:hover:file:bg-blue-900"
                />
                 {image && <img src={image} alt="Preview" className="mt-4 rounded-md max-h-48" />}
            </div>
          </div>
          <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/50 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500">Hủy</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700">Gửi báo cáo & Hoàn thành</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;