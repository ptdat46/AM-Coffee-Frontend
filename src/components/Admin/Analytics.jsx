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
  const [isLoading, setIsLoading] = useState(true);
  const [charts, setCharts] = useState({
    reactions: {
      labels: [],
      datasets: [{
        label: 'Lượt thả cảm xúc',
        data: [],
        borderColor: '#1e3932',
        backgroundColor: '#1e3932',
        tension: 0.4
      }]
    },
    views: {
      labels: [],
      datasets: [{
        label: 'Lượt xem',
        data: [],
        backgroundColor: '#1e3932',
      }]
    }
  });

  const [weeklyStats, setWeeklyStats] = useState([]);
  const [totalLikes, setTotalLikes] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchWeeklyStats = async () => {
      const response = await adminApi.getWeeklyStats();
      if (response && response.data) {
        const total_likes = Array.isArray(response.data.likes) ? response.data.likes.reduce((sum, item) => sum + item.likes, 0) : 0;
        setTotalLikes(total_likes);
        const total_views = Array.isArray(response.data.views) ? response.data.views.reduce((sum, item) => sum + item.views, 0) : 0;
        setTotalViews(total_views);
        setWeeklyStats(response.data);
        const likeLabels = Array.isArray(response.data.likes) ? response.data.likes.map(item => item.date) : [];
        const likeData = Array.isArray(response.data.likes) ? response.data.likes.map(item => item.likes) : [];
        const viewLabels = Array.isArray(response.data.views) ? response.data.views.map(item => item.date) : [];
        const viewData = Array.isArray(response.data.views) ? response.data.views.map(item => item.views) : [];
        setCharts({
          reactions: {
            labels: likeLabels,
            datasets: [{
              label: 'Lượt thả cảm xúc',
              data: likeData,
              borderColor: '#1e3932',
              backgroundColor: '#1e3932',
              tension: 0.4
            }]
          },
          views: {
            labels: viewLabels,
            datasets: [{
              label: 'Lượt xem',
              data: viewData,
              backgroundColor: '#1e3932',
            }]
          }
        });
      }
    };
    const fetchPosts = async () => {
      const response = await adminApi.getPostAnalytics();
      if (response && response.data) {
        setPosts(response.data);
      }
    };
    const load = async () => {
      setIsLoading(true);
      await Promise.all([fetchWeeklyStats(), fetchPosts()]);
      setIsLoading(false);
    };
    load();
  }, []);

  if (isLoading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-96">
        <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Bảng phân tích dữ liệu</h1>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#1e3932] border-t-transparent" />
        <div className="mt-4 text-[#1e3932] font-medium">Đang tải dữ liệu...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-[#1e3932] mb-8">Bảng phân tích dữ liệu</h1>
      <div className="grid grid-cols-2 gap-6 mb-10">
        <div className="bg-[#1e3932] text-[#f3f1e7] p-6 rounded shadow-md text-center">
          <div className="font-bold text-xl">Tổng lượt xem</div>
          <div className="text-3xl mt-2">{totalViews}</div>
        </div>
        <div className="bg-[#1e3932] text-[#f3f1e7] p-6 rounded shadow-md text-center">
          <div className="font-bold text-xl">Tương tác, thả cảm xúc</div>
          <div className="text-3xl mt-2">{totalLikes}</div>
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
