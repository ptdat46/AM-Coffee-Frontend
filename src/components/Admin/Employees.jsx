import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

const ROLES = ["Editor","Quản lý chi nhánh"];

export default function Employees({ employees, onDelete, onSave }) {
  const [edits, setEdits] = useState({});
  const [confirmId, setConfirmId] = useState(null);
  const handleRoleChange = (id, role) => {
    setEdits(e => ({ ...e, [id]: role }));
  };
  const confirmDelete = (id) => {
    setConfirmId(id);
  };
  const handleDelete = (id) => {
    onDelete(id);
    setConfirmId(null);
    toast.success('Employee deleted');
  };
  const handleSave = () => {
    onSave(edits);
    toast.success('Changes saved');
    setEdits({});
  };
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[#1e3932] mb-6">Danh sách nhân viên</h1>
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
                <td className="px-4 py-2 text-center">{emp.branch}</td>
                <td className="px-4 py-2 text-center">
                  <select
                    className="border rounded px-2 py-1 bg-white"
                    value={edits[emp.id] || emp.role}
                    onChange={e => handleRoleChange(emp.id, e.target.value)}
                  >
                    {ROLES.map(r=> <option key={r}>{r}</option>)}
                  </select>
                </td>
                <td className="px-4 py-2 text-center">
                  <button
                    className="p-2 rounded hover:bg-[#edead8] text-[#1e3932]"
                    onClick={() => confirmDelete(emp.id)}
                  >
                    <FaTrash />
                  </button>
                  {confirmId === emp.id && (
                    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-20">
                      <div className="bg-white rounded shadow p-8 text-center">
                        <div className="text-lg mb-4 font-semibold">Bạn có chắc chắn muốn xoá nhân viên này?</div>
                        <button
                          className="mr-4 bg-[#1e3932] text-[#f3f1e7] px-4 py-2 rounded"
                          onClick={() => handleDelete(emp.id)}
                        >Đúng, xoá</button>
                        <button
                          className="bg-gray-200 text-[#1e3932] px-4 py-2 rounded"
                          onClick={() => setConfirmId(null)}
                        >Huỷ</button>
                      </div>
                    </div>
                  )}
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
    </div>
  );
}

