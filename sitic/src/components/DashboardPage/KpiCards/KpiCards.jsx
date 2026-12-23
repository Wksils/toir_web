import { Statistic } from 'antd';
import './KpiCards.scss';

export default function KpiCards({ stats, ordersCount, overdueCount }) {
  const inWork = stats?.equipmentByStatus?.find((x) => x.status === 'в работе')?.count || 0;
  const inRepair = stats?.equipmentByStatus?.find((x) => x.status === 'в ремонте')?.count || 0;

  return (
    <section className="kpi-section">
      <div className="kpi-section__inner">
        <div className="kpi-card"><Statistic title="Всего оборудования" value={stats?.totalEquipment || 0} /></div>
        <div className="kpi-card"><Statistic title="В работе" value={inWork} valueStyle={{ color: '#16a34a' }} /></div>
        <div className="kpi-card"><Statistic title="В ремонте" value={inRepair} valueStyle={{ color: '#ea580c' }} /></div>
        <div className="kpi-card"><Statistic title="Всего заявок" value={ordersCount} valueStyle={{ color: '#2563eb' }} /></div>
        <div className="kpi-card"><Statistic title="Просрочено ТО" value={overdueCount} valueStyle={{ color: '#dc2626' }} /></div>
        <div className="kpi-card"><Statistic title="Общий простой (ч)" value={stats?.totalDowntimeHours || 0} /></div>
      </div>
    </section>
  );
}