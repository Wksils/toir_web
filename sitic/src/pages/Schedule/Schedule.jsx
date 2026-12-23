import { Tag } from 'antd';
import DataTableSection from '../../components/ListsPage/DataTableSection/DataTableSection';

const columns = [
  { title: 'Дата плана', dataIndex: 'plannedDate', key: 'plannedDate', sorter: (a, b) => a.plannedDate.localeCompare(b.plannedDate) },
  { title: 'Инв. №', dataIndex: 'equipmentInventory', key: 'equipmentInventory' },
  { title: 'Оборудование', dataIndex: 'equipmentName', key: 'equipmentName' },
  { title: 'Вид ТО', dataIndex: 'maintenanceName', key: 'maintenanceName' },
  { title: 'Бригада', dataIndex: 'crewName', key: 'crewName', render: (v) => v || '—' },
  {
    title: 'Состояние',
    key: 'overdue',
    render: (_, r) => (r.isOverdue ? <Tag color="red">Просрочено</Tag> : <Tag color="blue">{r.status}</Tag>),
  },
];

export default function Schedule() {
  return (
    <main style={{ minHeight: 'calc(100vh - 6.75rem)' }}>
      <DataTableSection
        title="График планового ТО"
        endpoint="/schedule"
        columns={columns}
        searchFields={['equipmentInventory', 'equipmentName', 'maintenanceName', 'crewName']}
      />
    </main>
  );
}