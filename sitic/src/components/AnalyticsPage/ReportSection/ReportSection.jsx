import { useState, useEffect } from 'react';
import { Select, DatePicker, Button, Table, message } from 'antd';
import dayjs from 'dayjs';
import api from '../../../api/axiosClient';
import './ReportSection.scss';

const { RangePicker } = DatePicker;

const columns = [
  { title: 'Раздел', dataIndex: 'blockName', key: 'blockName', width: '30%' },
  { title: 'Показатель', dataIndex: 'metric', key: 'metric', width: '50%' },
  { title: 'Значение', dataIndex: 'val', key: 'val', width: '20%' },
];

export default function ReportSection() {
  const [workshops, setWorkshops] = useState([]);
  const [workshopId, setWorkshopId] = useState(null);
  const [dates, setDates] = useState([dayjs().subtract(30, 'day'), dayjs()]);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/Lookups/workshops').then((list) => {
      setWorkshops(list);
      if (list.length > 0) setWorkshopId(list[0].id);
    });
  }, []);

  const loadReport = async () => {
    if (!workshopId || !dates?.[0] || !dates?.[1]) return;
    setLoading(true);
    try {
      const from = dates[0].format('YYYY-MM-DD');
      const to = dates[1].format('YYYY-MM-DD');
      const data = await api.get(`/Analytics/workshop-report?workshopId=${workshopId}&from=${from}&to=${to}`);
      setRows(data.map((r, idx) => ({ ...r, key: idx })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (workshopId) loadReport();
  }, [workshopId]);

  // Выгрузка текущей таблицы в CSV с BOM для кириллицы
  const exportCsv = () => {
    if (!rows.length) return message.warning('Нет данных для выгрузки');
    const header = 'Раздел;Показатель;Значение\n';
    const body = rows.map((r) => `"${r.blockName}";"${r.metric}";${r.val}`).join('\n');
    const blob = new Blob(['\uFEFF' + header + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toir_analytics_${dayjs().format('YYYYMMDD_HHmm')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Генерация и скачивание PDF через 15-секундную ссылку API
  const exportPdf = async () => {
    if (!workshopId || !dates?.[0] || !dates?.[1]) return;
    const from = dates[0].format('YYYY-MM-DD');
    const to = dates[1].format('YYYY-MM-DD');
    const linkData = await api.post(`/Export/workshop-report/link?workshopId=${workshopId}&from=${from}&to=${to}`);
    const blob = await api.get(linkData.downloadUrl.replace(/^\/api/, ''), { responseType: 'blob' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
  };

  return (
    <section className="report-section">
      <div className="report-section__inner">
        <div className="report-section__toolbar">
          <h2>Аналитика и сводный отчёт по цеху</h2>
          <div className="report-section__controls">
            <Select
              style={{ minWidth: '14rem' }}
              placeholder="Выберите цех"
              value={workshopId}
              onChange={setWorkshopId}
              options={workshops.map((w) => ({ value: w.id, label: w.name }))}
            />
            <RangePicker value={dates} onChange={setDates} format="DD.MM.YYYY" />
            <Button type="primary" onClick={loadReport} loading={loading}>Сформировать</Button>
            <Button onClick={exportCsv}>Экспорт CSV</Button>
            <Button danger onClick={exportPdf}>Экспорт PDF</Button>
          </div>
        </div>

        <Table dataSource={rows} columns={columns} loading={loading} pagination={false} />
      </div>
    </section>
  );
}