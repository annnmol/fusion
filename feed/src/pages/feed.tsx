export default function FeedPage({ user = null }: { user?: { email: string } | null }) {
  console.log('Feed page rendered with user:', user);
  return (
    <main>
      <h1>Feed</h1>
      <p>This is the feed page.</p>
      {user && <p>Signed in as {user.email}</p>}
    </main>
  );
}
