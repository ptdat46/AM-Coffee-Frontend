import { useState } from 'react';
import AdminSidebar from '../components/Admin/AdminSidebar.jsx';
import Analytics from '../components/Admin/Analytics';
import Employees from '../components/Admin/Employees';
import { Toaster } from 'react-hot-toast';

const dummyStats = {
  views: 16900,
  interactions: 4600,
  reactions: 3200
};
const dummyCharts = {
  reactions: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{
      label: 'Reactions',
      data: [330,410,380,300,370,420,490],
      borderColor: '#1e3932',
      backgroundColor: '#1e3932',
      tension: 0.4
    }]
  },
  views: {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    datasets: [{
      label: 'Views',
      data: [700,900,800,750,850,1050,1100],
      backgroundColor: '#1e3932',
    }]
  }
};
const dummyEmployees = [
  { id:1, name:'Nguyễn Văn A', email:'a@starbucks.com', branch:'Hà Nội', role:'Staff' },
  { id:2, name:'Trần Thị B', email:'b@starbucks.com', branch:'Đà Nẵng', role:'Manager' },
  { id:3, name:'Lê Văn C', email:'c@starbucks.com', branch:'TP.HCM', role:'Director' },
];

export default function App() {
  const [current, setCurrent] = useState('analytics');
  const [employees, setEmployees] = useState(dummyEmployees);
  const handleDelete = (id) => {
    setEmployees(employees.filter(e => e.id !== id));
  };
  const handleSave = (edits) => {
    setEmployees(employees.map(e =>
      edits[e.id] ? {...e, role: edits[e.id]} : e
    ));
  };
  return (
    <div className="flex min-h-screen bg-[#f3f1e7]">
      <AdminSidebar current={current} onNav={setCurrent} />
      <main className="flex-1">
        <Toaster />
        {current === 'analytics' && <Analytics stats={dummyStats} charts={dummyCharts} />}
        {current === 'employees' && (
          <Employees
            employees={employees}
            onDelete={handleDelete}
            onSave={handleSave}
          />
        )}
      </main>
    </div>
  );
}
