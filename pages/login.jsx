import { useState } from 'react';
import { Form } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Login attempted with:', { email, password });
    alert('Login data: ' + email + ' / ' + password);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
      <div className="card p-4" style={{ width: '400px' }}>
        <h2 className="text-center mb-4">Login</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            /></div>
 {/*<div>        
<Form>
    <input
      type="checkbox"
      className="form-check-input"
      id="remember"
    />
    <label htmlFor="remember" className="form-check-label">
      Remember me
    </label>
  </Form></div> */}
  
{/*<Form.Item name="remember" valuePropName="checked" label={null}>
      <Checkbox>Remember me</Checkbox>
    </Form.Item>*/}

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>
        
        <p className="text-center mt-3">
          Don't have an account ? <a href="/signup">Sign-up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;



/*  deign....import React, { useState } from 'react';
import { Button, Form, Input, message } from 'antd';

const Login = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    
    try {
     
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: values.username,
          password: values.password,
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        message.success('Connexion réussie !');
        onLogin(data.user?.email || values.username);
      } else {
        message.error(data.message || 'Erreur de connexion');
      }
    } catch (error) {
      message.error('Impossible de se connecter au serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: '#f0f2f5'
    }}>
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        width: '400px'
      }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Connexion</h2>
        
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            label="Nom d'utilisateur"
            name="username"
            rules={[{ required: true, message: 'Champ requis' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mot de passe"
            name="password"
            rules={[{ required: true, message: 'Champ requis' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              style={{ width: '100%' }}
              loading={loading}
            >
              Se connecter
            </Button>
          </Form.Item>
          
          <div style={{ textAlign: 'center' }}>
            <a href="/signup">Pas encore de compte ? S'inscrire</a>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Login;*/