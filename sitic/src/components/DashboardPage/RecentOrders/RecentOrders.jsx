import { Table, Tag } from 'antd';
import './RecentOrders.scss';

const columns = [
  { title: 'Номер', dataIndex: 'number', key: 'number' },
  { title: 'Оборудование', dataIndex: 'equipmentName', key: 'equipmentName' },
  { title: 'Тип', dataIndex: 'type', key: 'type' },
  {
    title: 'Приоритет',
    dataIndex: 'priority',
    key: 'priority',
    render: (p) => <Tag color={p === 'критический' ? 'red' : p === 'высокий' ? 'orange' : 'blue'}>{p}</Tag>,
  },
  { title: 'Статус', dataIndex: 'status', key: 'status' },
  { title: 'Бригада', dataIndex: 'crewName', key: 'crewName', render: (v) => v || '—' },
];

export default function RecentOrders({ orders }) {
  return (
    <section className="recent-section">
      <div className="recent-section__inner">
        <h3>Последние 10 заявок</h3>
        <Table dataSource={orders.slice(0, 10)} columns={columns} rowKey="id" pagination={false} size="middle" />
      </div>
    </section>
  );
}