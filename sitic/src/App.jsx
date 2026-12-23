import { BrowserRouter, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import './App.scss';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Analytics from './pages/Analytics/Analytics';
import WorkOrders from './pages/WorkOrders/WorkOrders';
import Equipment from './pages/Equipment/Equipment';
import Schedule from './pages/Schedule/Schedule';

function LayoutShell() {
  const { pathname } = useLocation();
  const isAuth = Boolean(localStorage.getItem('toir_token'));
  const isLoginPage = pathname === '/login';

  if (!isAuth && !isLoginPage) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      {!isLoginPage && <Header />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" index element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/work-orders" element={<WorkOrders />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/schedule" element={<Schedule />} />
      </Routes>
      {!isLoginPage && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LayoutShell />
    </BrowserRouter>
  );
}
