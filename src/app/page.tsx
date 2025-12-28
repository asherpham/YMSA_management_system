import Link from 'next/link';
import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();

  return (
    <main style={{ padding: '4rem', textAlign: 'center' }}>
      <h1>YMSA Management System</h1>
      <p style={{ margin: '2rem 0' }}>Welcome to the system.</p>
      
      {session ? (
        <div>
          <p>You are logged in as {session.user?.email}</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
             <Link href="/dashboard" style={{ color: 'blue', textDecoration: 'underline' }}>Go to User Dashboard</Link>
             {session.user?.role === 'ADMIN' && (
                <Link href="/admin/dashboard" style={{ color: 'red', textDecoration: 'underline' }}>Go to Admin Dashboard</Link>
             )}
          </div>
        </div>
      ) : (
        <Link href="/login" style={{ padding: '0.75rem 1.5rem', background: 'black', color: 'white', borderRadius: '4px', textDecoration: 'none' }}>
          Login
        </Link>
      )}
    </main>
  );
}
