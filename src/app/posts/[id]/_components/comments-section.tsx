'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { formatDistanceToNow } from 'date-fns';
import { Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import type { Comment, User } from '@/lib/types';
import { addComment } from './actions';

interface CommentsSectionProps {
  postId: string;
  comments: (Comment & { author: User })[];
  currentUser: User | null;
}

const commentSchema = z.object({
  content: z.string().min(3, 'Comment must be at least 3 characters.'),
});

export function CommentsSection({
  postId,
  comments,
  currentUser,
}: CommentsSectionProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof commentSchema>>({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: '' },
  });

  const onSubmit = (values: z.infer<typeof commentSchema>) => {
    if (!currentUser) return;
    startTransition(async () => {
      const result = await addComment(postId, currentUser.id, values.content);
      if (result.error) {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      } else {
        toast({ title: 'Success', description: 'Your comment has been posted.' });
        form.reset();
        // In a real app, we'd likely re-fetch or optimistically update the comments list.
        // For this demo, a page refresh would show the new (mock) comment.
      }
    });
  };

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold font-headline mb-6">
        Comments ({comments.length})
      </h2>
      <Separator className="mb-6" />
      {currentUser?.role === 'student' && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mb-8">
            <div className="flex items-start space-x-4">
              <Avatar>
                <AvatarImage src={currentUser.avatarUrl} />
                <AvatarFallback>
                  {currentUser.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Add a public comment..."
                          className="w-full"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end mt-2">
                  <Button type="submit" disabled={isPending}>
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Post Comment
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </Form>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
              <AvatarFallback>
                {comment.author.name.split(' ').map((n) => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-baseline space-x-2">
                <p className="font-semibold">{comment.author.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
              <p className="mt-1 text-sm">{comment.content}</p>
            </div>
          </div>
        ))}
         {comments.length === 0 && (
            <p className="text-muted-foreground text-center py-8">No comments yet. Be the first to comment!</p>
        )}
      </div>
    </div>
  );
}
