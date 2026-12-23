import { useState, useEffect } from 'react';
import { Input, Button, Table, Modal, Descriptions } from 'antd';
import api from '../../../api/axiosClient';
import './DataTableSection.scss';

export default function DataTableSection({ title, endpoint, columns, searchFields = [] }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await api.get(endpoint);
      setItems(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [endpoint]);

  const filtered = items.filter((row) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return searchFields.some((field) => String(row[field] || '').toLowerCase().includes(q));
  });

  const tableColumns = [
    ...columns,
    {
      title: 'Действия',
      key: 'actions',
      render: (_, record) => (
        <Button size="small" onClick={() => setSelectedItem(record)}>
          Подробнее
        </Button>
      ),
    },
  ];

  return (
    <section className="list-section">
      <div className="list-section__inner">
        <div className="list-section__header">
          <h2>{title}</h2>
          <div className="list-section__actions">
            <Input.Search
              placeholder="Поиск..."
              allowClear
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: '18rem' }}
            />
            <Button onClick={loadData} loading={loading}>Обновить</Button>
          </div>
        </div>

        <Table
          dataSource={filtered}
          columns={tableColumns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 'max-content' }}
        />

        <Modal
          title="Детальная информация"
          open={Boolean(selectedItem)}
          onCancel={() => setSelectedItem(null)}
          footer={<Button onClick={() => setSelectedItem(null)}>Закрыть</Button>}
          width="42rem"
        >
          {selectedItem && (
            <Descriptions bordered column={1} size="small">
              {Object.entries(selectedItem).map(([key, val]) => (
                <Descriptions.Item key={key} label={key}>
                  {val === null || val === undefined ? '—' : String(val)}
                </Descriptions.Item>
              ))}
            </Descriptions>
          )}
        </Modal>
      </div>
    </section>
  );
}