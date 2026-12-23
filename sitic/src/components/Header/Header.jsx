import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from 'antd';
import './Header.scss';

export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('toir_user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('toir_token');
    localStorage.removeItem('toir_user');
    navigate('/login');
  };

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__logo">ТОиР-Проф</div>
        <nav className="app-header__nav">
          <NavLink to="/">Дашборд</NavLink>
          <NavLink to="/analytics">Аналитика и отчёты</NavLink>
          <NavLink to="/work-orders">Заявки</NavLink>
          <NavLink to="/equipment">Оборудование</NavLink>
          <NavLink to="/schedule">График ТО</NavLink>
        </nav>
        <div className="app-header__user">
          <span>{user.fullName || 'Руководитель'}</span>
          <Button size="small" danger onClick={handleLogout}>Выйти</Button>
        </div>
      </div>
    </header>
  );
}