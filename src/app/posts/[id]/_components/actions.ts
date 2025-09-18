'use server';

import { revalidatePath } from 'next/cache';
import { convertResource } from '@/ai/flows/resource-type-conversion';
import { comments } from '@/lib/mock-data';

/**
 * Server action to add a comment to a post.
 * In a real app, this would write to a database. Here, it just simulates success.
 */
export async function addComment(
  postId: string,
  authorId: string,
  content: string
) {
  try {
    // console.log(`Adding comment to post ${postId} by ${authorId}: ${content}`);
    // Simulate adding to the mock data array
    comments.push({
      id: `comment-${Date.now()}`,
      postId,
      authorId,
      content,
      createdAt: new Date().toISOString(),
    });
    revalidatePath(`/posts/${postId}`);
    return { success: true };
  } catch (error) {
    return { error: 'Failed to post comment.' };
  }
}

/**
 * Server action to convert a file using the GenAI flow.
 */
export async function convertFile(resourceDataUri: string, targetType: string) {
  try {
    const result = await convertResource({ resourceDataUri, targetType });
    return { dataUri: result.convertedResourceDataUri };
  } catch (error) {
    console.error('File conversion failed:', error);
    return { error: 'Sorry, we were unable to convert your file at this time.' };
  }
}
