import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

type Mode = 'login' | 'register';

function LoginPage() {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (mode === 'login') {
        await authService.login(email, password);
      } else {
        await authService.register(email, password);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(mode === 'login' ? 'Unable to sign in.' : 'Unable to register.');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{mode === 'login' ? 'Login' : 'Create an account'}</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
          />
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="button" type="submit">
            {mode === 'login' ? 'Sign In' : 'Sign Up'}
          </button>
        </form>
        <p style={{ marginTop: '1rem' }}>
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  cursor: 'pointer',
                  padding: 0,
                }}
                onClick={() => setMode('register')}
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  cursor: 'pointer',
                  padding: 0,
                }}
                onClick={() => setMode('login')}
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
