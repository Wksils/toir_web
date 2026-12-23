import { useState, useCallback } from 'react';
import api from '../../api/axiosClient';
import { usePolling } from '../../hooks/usePolling';
import KpiCards from '../../components/DashboardPage/KpiCards/KpiCards';
import ChartsSection from '../../components/DashboardPage/ChartsSection/ChartsSection';
import RecentOrders from '../../components/DashboardPage/RecentOrders/RecentOrders';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [overdueCount, setOverdueCount] = useState(0);

  const loadAll = useCallback(async () => {
    const [dashData, ordersData, overdueData] = await Promise.all([
      api.get('/Analytics/dashboard'),
      api.get('/work-orders'),
      api.get('/schedule?onlyOverdue=true'),
    ]);
    setStats(dashData);
    setOrders(ordersData);
    setOverdueCount(overdueData.length);
  }, []);

  usePolling(loadAll, 30000);

  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', padding: '1.5rem 0', minHeight: 'calc(100vh - 6.75rem)' }}>
      <KpiCards stats={stats} ordersCount={orders.length} overdueCount={overdueCount} />
      <ChartsSection stats={stats} />
      <RecentOrders orders={orders} />
    </main>
  );
}