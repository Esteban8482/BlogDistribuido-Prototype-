import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getPosts, getUsers } from '@/lib/mock-data';
import { getCurrentUser } from '@/lib/auth';
import { PostCard } from '@/components/post-card';

export default async function Home() {
  const posts = await getPosts();
  const users = await getUsers();
  const currentUser = await getCurrentUser();

  const postsWithAuthors = posts.map((post) => ({
    ...post,
    author: users.find((user) => user.id === post.authorId)!,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Course Announcements
        </h1>
        {currentUser?.role === 'professor' && (
          <Button asChild>
            <Link href="/posts/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Post
            </Link>
          </Button>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {postsWithAuthors.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
