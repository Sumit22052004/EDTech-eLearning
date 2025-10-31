import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleLogin(e: any) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      setSuccess('Login successful!');
      localStorage.setItem('user', JSON.stringify(data));
      window.location.href = '/profile';
    } else {
      setError(data.error || 'Login failed');
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-[60vh] flex items-center justify-center bg-blue-50 py-10">
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-2xl shadow-xl border border-gray-200 max-w-md w-full px-10 py-10 flex flex-col gap-6"
        >
          <h1 className="text-3xl font-bold text-blue-900 mb-2 text-center">Login</h1>
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-300 bg-blue-50 text-gray-800 focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-300 bg-blue-50 text-gray-800 focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition font-bold"
          >
            Login
          </button>
          {error && <div className="text-center text-red-500">{error}</div>}
          {success && <div className="text-center text-green-600">{success}</div>}
          <p className="text-center text-sm mt-2">
            No account? <a href="/signup" className="text-blue-600 hover:underline">Sign Up</a>
          </p>
        </form>
      </main>
      <Footer />
    </>
  );
}
