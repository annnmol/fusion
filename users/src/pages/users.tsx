export default function Users({ user = null }: { user?: { email: string } | null }) {
  console.log('Users page rendered with user:', user);
  return (
    <main>
      <h1>Users</h1>
      <p>This is the users page.</p>
      {user && <p>Signed in as {user.email}</p>}
    </main>
  );
}
