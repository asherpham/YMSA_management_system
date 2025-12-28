import { auth, signOut } from '@/auth';

export default async function AdminDashboard() {
  const session = await auth();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Admin Dashboard</h1>
      <div style={{ padding: '1rem', border: '1px solid #ccc', margin: '1rem 0' }}>
        <p><strong>Welcome, {session?.user?.name}</strong></p>
        <p>Email: {session?.user?.email}</p>
        <p>Role: {session?.user?.role}</p>
      </div>
      <p>This page is protected and only accessible to ADMIN users.</p>
      <form
        action={async () => {
          'use server';
          await signOut();
        }}
      >
        <button style={{ padding: '0.5rem 1rem', cursor: 'pointer' }} type="submit">Sign Out</button>
      </form>
    </div>
  );
}
