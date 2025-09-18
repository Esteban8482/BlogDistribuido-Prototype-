import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Post, User } from '@/lib/types';

interface PostHeaderProps {
  post: Post;
  author: User;
}

export function PostHeader({ post, author }: PostHeaderProps) {
  return (
    <header className="mb-8">
      <Button variant="ghost" asChild className="-ml-4 mb-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to all posts
        </Link>
      </Button>
      <h1 className="text-4xl font-bold font-headline tracking-tight mb-4">
        {post.title}
      </h1>
      <div className="flex items-center text-sm text-muted-foreground">
        <Avatar className="h-8 w-8 mr-3">
          <AvatarImage src={author.avatarUrl} alt={author.name} />
          <AvatarFallback>
            {author.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-foreground">{author.name}</p>
          <p>Posted on {format(new Date(post.createdAt), 'MMMM d, yyyy')}</p>
        </div>
      </div>
    </header>
  );
}
