import { useEffect, useState } from "react";
import { FaTrash, FaPlus, FaSync } from "react-icons/fa";
import toast from "react-hot-toast";
import { adminApi } from '../../utils/api';

const ROLES = ["Editor","Quản lý chi nhánh"];
const STORES_NAMES = {
  1: 'Hà Nội',
  2: 'Sài Gòn',
  3: 'Đà Nẵng', 
}

export default function Employees() {
  const [isLoading, setIsLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [editRoles, setEditRole] = useState([]);
  const [isAddingEmployee, setIsAddingEmployee] = useState(false);
  const [addForm, setAddForm] = useState({
    email: '',
    name: '',
    phone: '',
    password: '',
    repassword: '',
    role: 'editor',
    store_id: 1,
  });

  useEffect(() => {
    const fetchEmployees = async () => {
      setIsLoading(true);
      // Simulate API call
      const response = await adminApi.getAllEmployees();
      setEmployees(response.data || []);
      setIsLoading(false);
    };
    fetchEmployees();
  }, []);

  const reloadEmployees = async () => {
    setIsLoading(true);
    const response = await adminApi.getAllEmployees();
    setEmployees(response.data || []);
    setIsLoading(false);
  };

  const handleRoleChange = (userId, newRole) => {
    setEditRole(prev => [...prev, { id: userId, role: newRole }]);
    setEmployees(prev =>
      prev.map(emp => emp.id === userId ? { ...emp, role: newRole } : emp)
    );
  }

  const handleSave = async () => {
    const response = await adminApi.updateRoleEmployees(editRoles);
    if (response.success) {
      toast.success('Cập nhật vai trò nhân viên thành công');
    } else {
      toast.error('Cập nhật vai trò nhân viên thất bại. ' + (response.error || ''));
    }
    setEditRole([]);
  }

  const handleAddEmployee = async (addForm) => {
    const response = await adminApi.addEmployee(addForm);
    if (response.success) {
      toast.success('Thêm nhân viên thành công');
    } else {
      toast.error('Thêm nhân viên thất bại. ' + (response.error || ''));
    }
    setIsAddingEmployee(false);
    setAddForm({ email: '', name: '', phone: '', password: '', repassword: '', role: 'editor', store_id: 1 });
  }

  const handleDeleteEmployees = async (employeeId, employeeRole) => {
    const payload = [{ id: employeeId, role: employeeRole }];
    const response = await adminApi.deleteEmployees(payload);
    if (response.success) {
      toast.success('Xoá nhân viên thành công');
      setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
    } else {
      toast.error('Xoá nhân viên thất bại. ' + (response.error || ''));
    }
  }

  if (isLoading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-96">
        <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Bảng danh sách nhân viên</h1>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#1e3932] border-t-transparent" />
        <div className="mt-4 text-[#1e3932] font-medium">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <h1 className="text-2xl font-bold text-[#1e3932]">Danh sách nhân viên</h1>
        <button
          type="button"
          className="ml-3 p-2 rounded-full bg-[#1e3932] text-white hover:bg-[#274d3c]"
          onClick={() => setIsAddingEmployee(true)}
          aria-label="Thêm nhân viên"
          title="Thêm nhân viên"
        >
          <FaPlus />
        </button>
        <button
          type="button"
          className="ml-2 p-2 rounded-full bg-[#1e3932] text-white hover:bg-[#274d3c]"
          onClick={() => reloadEmployees()}
          aria-label="Tải lại danh sách"
          title="Tải lại danh sách"
        >
          <FaSync />
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full bg-[#f3f1e7] rounded shadow mb-6 text-[#1e3932]">
          <thead>
            <tr className="bg-[#edead8]">
              <th className="px-4 py-2 text-center">Họ tên:</th>
              <th className="px-4 py-2 text-center">Email:</th>
              <th className="px-4 py-2 text-center">Chi nhánh</th>
              <th className="px-4 py-2 text-center">Vị trí</th>
              <th className="px-4 py-2 text-center">Điều khiển</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id} className="border-b">
                <td className="px-4 py-2 text-center">{emp.name}</td>
                <td className="px-4 py-2 text-center">{emp.email}</td>
                <td className="px-4 py-2 text-center">{STORES_NAMES[emp.store_id]}</td>
                <td className="px-4 py-2 text-center">
                  <select
                    className="border rounded px-2 py-1 bg-white"
                    value={emp.role}
                    onChange={e => handleRoleChange(emp.id, e.target.value)}
                  >
                    <option value="editor">Editor</option>
                    <option value="manager">Quản lý chi nhánh</option>
                  </select>
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    className="p-2 rounded hover:bg-[#edead8] text-[#1e3932]"
                    onClick={() => {
                      if (window.confirm('Bạn có chắc chắn muốn xoá nhân viên này không?')) {
                        handleDeleteEmployees(emp.id, emp.role);
                      }
                    }}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        className="bg-[#1e3932] text-[#f3f1e7] px-6 py-2 rounded hover:bg-[#274d3c] font-semibold shadow"
        onClick={handleSave}
      >
        Lưu thay đổi
      </button>
      {isAddingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-[#f3f1e7] w-full max-w-lg rounded-xl shadow-xl border border-[#edead8]">
            <div className="px-6 py-4 border-b border-[#edead8]">
              <h3 className="text-xl font-semibold text-[#1e3932]">Thêm nhân viên</h3>
            </div>
            <form
              className="px-6 py-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (addForm.password !== addForm.repassword) {
                  toast.error('Mật khẩu nhập lại không khớp');
                  return;
                }
                handleAddEmployee(addForm);
              }}
            >
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1e3932] mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                    value={addForm.email}
                    onChange={(e) => setAddForm(f => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e3932] mb-1">Họ tên</label>
                  <input
                    type="text"
                    className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                    value={addForm.name}
                    onChange={(e) => setAddForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1e3932] mb-1">Số điện thoại</label>
                  <input
                    type="tel"
                    className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                    value={addForm.phone}
                    onChange={(e) => setAddForm(f => ({ ...f, phone: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Mật khẩu</label>
                    <input
                      type="password"
                      className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                      value={addForm.password}
                      onChange={(e) => setAddForm(f => ({ ...f, password: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Nhập lại mật khẩu</label>
                    <input
                      type="password"
                      className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                      value={addForm.repassword}
                      onChange={(e) => setAddForm(f => ({ ...f, repassword: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Vai trò</label>
                    <select
                      className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                      value={addForm.role}
                      onChange={(e) => setAddForm(f => ({ ...f, role: e.target.value }))}
                    >
                      <option value="editor">Editor</option>
                      <option value="manager">Manager</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1e3932] mb-1">Chi nhánh</label>
                    <select
                      className="w-full rounded-md border border-[#d7d3c6] bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3932]"
                      value={addForm.store_id}
                      onChange={(e) => setAddForm(f => ({ ...f, store_id: Number(e.target.value) }))}
                    >
                      {Object.entries(STORES_NAMES).map(([id, name]) => (
                        <option key={id} value={id}>{name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[#edead8]">
                <button
                  type="button"
                  className="px-4 py-2 rounded-md bg-gray-200 text-[#1e3932] hover:bg-gray-300"
                  onClick={() => { setIsAddingEmployee(false); }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md bg-[#1e3932] text-[#f3f1e7] hover:bg-[#274d3c]"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

