import { Task, User, TaskStatus } from '../types';

// This will use the global XLSX variable from the CDN script in index.html
declare var XLSX: any;

export const exportTasksToExcel = (tasks: Task[], users: User[], month: Date) => {
    if (typeof XLSX === 'undefined') {
        console.error("XLSX library is not loaded. Make sure the script is in index.html.");
        alert("Không thể xuất file Excel. Vui lòng thử lại sau.");
        return;
    }

    const userMap = new Map(users.map(u => [u.tai_khoan, u.ten_nhan_vien]));

    const dataToExport = tasks.sort((a,b) => a.date.getTime() - b.date.getTime()).map(task => {
        // Flatten inspection details from the most recent report, if available
        const inspectionItems = task.inspectionDetails.split('\n').map(line => line.split(':')[0].trim()).filter(Boolean);
        const latestReport = task.reports.length > 0 ? task.reports[task.reports.length - 1] : null;
        const reportInspectionData = latestReport?.inspectionData || {};
        const inspectionColumns: Record<string, string> = {};
        inspectionItems.forEach(item => {
            inspectionColumns[item] = reportInspectionData[item] || '';
        });

        return {
            'Ngày': task.date.toLocaleDateString('vi-VN'),
            'Tên công việc': task.name,
            'Người Phân công': task.assignees.map(id => userMap.get(id) || id).join(', '),
            'Trạng thái': task.status === TaskStatus.Completed ? 'Hoàn thành' : 'Chưa hoàn thành',
            ...inspectionColumns, // Spread the dynamic inspection columns
            'Ghi chú báo cáo': task.reports.map(r => r.notes).join(' | '),
        };
    });

    if (dataToExport.length === 0) {
        alert("Không có dữ liệu công việc để xuất cho tháng này.");
        return;
    }

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'PhanCongCongViec');

    // Auto-size columns for better readability
    const firstRow = dataToExport[0];
    if (firstRow) {
        const columnWidths = Object.keys(firstRow).map(key => ({
             wch: Math.max(
                key.length, 
                ...dataToExport.map(row => (row[key as keyof typeof row] || '').toString().length)
            ) + 2 // add a little padding
        }));
        worksheet['!cols'] = columnWidths;
    }

    const fileName = `PhanCong_${month.getMonth() + 1}_${month.getFullYear()}.xlsx`;
    XLSX.writeFile(workbook, fileName);
};