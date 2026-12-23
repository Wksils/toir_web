import { Tag } from 'antd';
import DataTableSection from '../../components/ListsPage/DataTableSection/DataTableSection';

const columns = [
  { title: 'Инв. №', dataIndex: 'inventoryNumber', key: 'inventoryNumber', sorter: (a, b) => a.inventoryNumber.localeCompare(b.inventoryNumber) },
  { title: 'Наименование', dataIndex: 'name', key: 'name' },
  { title: 'Модель', dataIndex: 'model', key: 'model' },
  { title: 'Серийный №', dataIndex: 'serialNumber', key: 'serialNumber' },
  { title: 'Цех', dataIndex: 'workshopName', key: 'workshopName' },
  {
    title: 'Статус',
    dataIndex: 'status',
    key: 'status',
    render: (s) => <Tag color={s === 'в работе' ? 'green' : s === 'в ремонте' ? 'orange' : 'red'}>{s}</Tag>,
  },
];

export default function Equipment() {
  return (
    <main style={{ minHeight: 'calc(100vh - 6.75rem)' }}>
      <DataTableSection
        title="Реестр оборудования"
        endpoint="/Equipment"
        columns={columns}
        searchFields={['inventoryNumber', 'name', 'model', 'serialNumber', 'workshopName']}
      />
    </main>
  );
}