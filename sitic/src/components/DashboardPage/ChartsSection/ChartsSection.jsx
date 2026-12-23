import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './ChartsSection.scss';

const COLORS = ['#16a34a', '#ea580c', '#2563eb', '#dc2626', '#64748b'];

export default function ChartsSection({ stats }) {
  const eqData = stats?.equipmentByStatus || [];
  const woData = stats?.workOrdersByStatus || [];

  return (
    <section className="charts-section">
      <div className="charts-section__inner">
        <div className="chart-box">
          <h3>Оборудование по статусам</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={eqData} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={90} label>
                {eqData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Заявки по статусам</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={woData}>
              <XAxis dataKey="status" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}