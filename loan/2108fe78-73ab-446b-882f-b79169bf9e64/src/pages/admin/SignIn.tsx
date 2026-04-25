import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
const AdminSignIn: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const {
    adminSignIn
  } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      setIsLoading(true);
      await adminSignIn(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Invalid admin credentials');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Admin Login</h2>
        </div>
        <Card>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && <div className="bg-red-900/50 text-red-300 p-3 rounded-md text-sm">
                {error}
              </div>}
            <div className="bg-gray-700/50 rounded p-3 text-sm text-gray-300 border border-gray-600">
              <p>Demo Admin Account:</p>
              <p>Email: admin@example.com</p>
              <p>Password: any password will work</p>
            </div>
            <Input label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="admin@example.com" />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
            <div>
              <Button type="submit" fullWidth disabled={isLoading}>
                {isLoading ? 'Signing In...' : 'Admin Sign In'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>;
};
export default AdminSignIn;