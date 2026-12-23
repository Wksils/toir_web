import { Tag } from 'antd';
import DataTableSection from '../../components/ListsPage/DataTableSection/DataTableSection';

const columns = [
  { title: 'Номер', dataIndex: 'number', key: 'number', sorter: (a, b) => a.number.localeCompare(b.number) },
  { title: 'Тип', dataIndex: 'type', key: 'type' },
  {
    title: 'Приоритет',
    dataIndex: 'priority',
    key: 'priority',
    render: (p) => <Tag color={p === 'критический' ? 'red' : p === 'высокий' ? 'orange' : 'blue'}>{p}</Tag>,
  },
  { title: 'Статус', dataIndex: 'status', key: 'status' },
  { title: 'Оборудование', dataIndex: 'equipmentName', key: 'equipmentName' },
  { title: 'Бригада', dataIndex: 'crewName', key: 'crewName', render: (v) => v || '—' },
  { title: 'Простой (ч)', dataIndex: 'downtimeHours', key: 'downtimeHours', render: (v) => v ?? '—' },
];

export default function WorkOrders() {
  return (
    <main style={{ minHeight: 'calc(100vh - 6.75rem)' }}>
      <DataTableSection
        title="Реестр заявок на ремонт"
        endpoint="/work-orders"
        columns={columns}
        searchFields={['number', 'equipmentName', 'description', 'status', 'crewName']}
      />
    </main>
  );
}