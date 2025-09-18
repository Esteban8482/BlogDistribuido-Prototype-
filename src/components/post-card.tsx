import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare } from 'lucide-react';
import type { Post, User } from '@/lib/types';
import { format } from 'date-fns';

interface PostCardProps {
  post: Post & { author: User };
}

export function PostCard({ post }: PostCardProps) {
  const contentSnippet =
    post.content.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...';

  return (
    <Link href={`/posts/${post.id}`} className="block">
      <Card className="h-full flex flex-col hover:border-primary/50 transition-colors">
        <CardHeader>
          <CardTitle className="font-headline text-xl leading-tight">
            {post.title}
          </CardTitle>
          <CardDescription>
            <div className="flex items-center text-xs pt-2">
              <Avatar className="h-6 w-6 mr-2">
                <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
                <AvatarFallback>
                  {post.author.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <span>
                {post.author.name} &middot;{' '}
                {format(new Date(post.createdAt), 'MMM d, yyyy')}
              </span>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground">{contentSnippet}</p>
        </CardContent>
        <CardFooter>
          <div className="flex items-center text-sm text-muted-foreground">
            <MessageSquare className="w-4 h-4 mr-1" />
            {post.comments.length} comment
            {post.comments.length !== 1 && 's'}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
