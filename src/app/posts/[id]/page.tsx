import { notFound } from 'next/navigation';
import { getPostById, getUserById } from '@/lib/mock-data';
import { getCurrentUser } from '@/lib/auth';
import { PostHeader } from './_components/post-header';
import { ResourceSection } from './_components/resource-section';
import { CommentsSection } from './_components/comments-section';

type PostPageProps = {
  params: {
    id: string;
  };
};

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostById(params.id);
  if (!post) {
    notFound();
  }

  const [author, currentUser, commentAuthors] = await Promise.all([
    getUserById(post.authorId),
    getCurrentUser(),
    Promise.all(post.comments.map((comment) => getUserById(comment.authorId))),
  ]);

  if (!author) {
    notFound();
  }

  const commentsWithAuthors = post.comments
    .map((comment, index) => ({
      ...comment,
      author: commentAuthors[index],
    }))
    .filter((comment) => comment.author);

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <PostHeader author={author} post={post} />

      <article
        className="prose dark:prose-invert lg:prose-lg max-w-none mt-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.resources.length > 0 && (
        <ResourceSection resources={post.resources} />
      )}

      <CommentsSection
        postId={post.id}
        comments={commentsWithAuthors as any}
        currentUser={currentUser}
      />
    </div>
  );
}
