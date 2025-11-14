import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

import { adminApi } from '../../utils/api';
import { useEffect, useState } from 'react';

export default function Analytics() {
  const stats = {
    views: 16900,
    interactions: 4600,
    reactions: 3200
  };
  const charts = {
    reactions: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Reactions',
        data: [330, 410, 380, 300, 370, 420, 490],
        borderColor: '#1e3932',
        backgroundColor: '#1e3932',
        tension: 0.4
      }]
    },
    views: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Views',
        data: [700, 900, 800, 750, 850, 1050, 1100],
        backgroundColor: '#1e3932',
      }]
    }
  };

  const [weeklyStats, setWeeklyStats] = useState([]);
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    const fetchWeeklyStats = async () => {
      // Fetch weekly stats from API
      const response = await adminApi.getWeeklyStats();
      setWeeklyStats(response.data);
    };
    const fetchPosts = async () => {
      const response = await adminApi.getPostAnalytics();
      setPosts(response.data);
    };
    fetchWeeklyStats();
    fetchPosts(); 
  }, []);
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Bảng phân tích dữ liệu</h1>

      <div className="grid grid-cols-2 gap-6 mb-10">
        <div className="bg-[#1e3932] text-[#f3f1e7] p-6 rounded shadow-md text-center">
          <div className="font-bold text-xl">Tổng lượt xem</div>
          <div className="text-3xl mt-2">{stats.views}</div>
        </div>
        <div className="bg-[#1e3932] text-[#f3f1e7] p-6 rounded shadow-md text-center">
          <div className="font-bold text-xl">Tương tác, thả cảm xúc</div>
          <div className="text-3xl mt-2">{stats.reactions}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
          <div className="mb-2 font-semibold text-[#1e3932]">Lượt xem theo thời gian</div>
          <Line data={charts.views} />
        </div>
        <div className="bg-white p-6 rounded shadow">
          <div className="mb-2 font-semibold text-[#1e3932]">Reactions theo thời gian</div>
          <Bar data={charts.reactions} />
        </div>
      </div>
    </div>
  );
}
