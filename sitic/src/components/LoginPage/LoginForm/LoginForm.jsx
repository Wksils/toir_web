import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, message } from 'antd';
import api from '../../../api/axiosClient';
import './LoginForm.scss';

export default function LoginForm() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const data = await api.post('/Auth/login', values);
      localStorage.setItem('toir_token', data.accessToken);
      localStorage.setItem('toir_user', JSON.stringify(data.user));
      message.success(`Добро пожаловать, ${data.user.fullName}`);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-section">
      <div className="login-section__card">
        <h2>ИС «ТОиР-Проф»</h2>
        <p>Вход в панель руководителя и аналитики</p>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Введите email' }]}>
            <Input placeholder="admin@toir.ru" size="large" />
          </Form.Item>
          <Form.Item name="password" label="Пароль" rules={[{ required: true, message: 'Введите пароль' }]}>
            <Input.Password placeholder="Введите пароль" size="large" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block size="large">
            Войти
          </Button>
        </Form>
      </div>
    </section>
  );
}