import type { User, Post, Comment, Resource } from './types';

export const users: User[] = [
  {
    id: 'user-prof-1',
    name: 'Dr. Anya Sharma',
    email: 'anya.sharma@university.edu',
    role: 'professor',
    avatarUrl: 'https://picsum.photos/seed/prof-anya/100/100',
  },
  {
    id: 'user-student-1',
    name: 'Ben Carter',
    email: 'ben.carter@university.edu',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/student-ben/100/100',
  },
];

const sampleTextDataUri =
  'data:text/plain;base64,SGVsbG8sIFdvcmxkISBUaGlzIGlzIGEgdGVzdCBmaWxlIGZvciBjb252ZXJzaW9uLg=='; // "Hello, World! This is a test file for conversion."

export const resources: Resource[] = [
  {
    id: 'res-1',
    name: 'Introduction to Quantum Computing Slides',
    type: 'slide',
    url: '#',
    dataUri: sampleTextDataUri,
  },
  {
    id: 'res-2',
    name: 'Syllabus_Fall2024.pdf',
    type: 'pdf',
    url: '#',
  },
  {
    id: 'res-3',
    name: 'Chapter 1: The Quantum Bit',
    type: 'reading',
    url: '#',
  },
  {
    id: 'res-4',
    name: 'NIST Quantum Physics Overview',
    type: 'link',
    url: '#',
  },
];

export const comments: Comment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    authorId: 'user-student-1',
    content: 'Thanks for the resources, Professor! Looking forward to the first lecture.',
    createdAt: '2024-08-28T10:00:00Z',
  },
];

export const posts: Omit<Post, 'comments'>[] = [
  {
    id: 'post-1',
    authorId: 'user-prof-1',
    title: 'Welcome to Advanced Quantum Mechanics!',
    content:
      "<p>Welcome everyone to the course! I'm excited to explore the fascinating world of quantum mechanics with you this semester.</p><p>Please find the course syllabus and the first week's lecture slides attached. Make sure to review the syllabus before our first class. The first reading assignment is also listed, which we will discuss in our session on Friday.</p><p>If you have any questions, don't hesitate to post a comment here or send me an email. Let's have a great semester!</p>",
    createdAt: '2024-08-28T09:00:00Z',
    resources: [resources[0], resources[1], resources[2]],
  },
  {
    id: 'post-2',
    authorId: 'user-prof-1',
    title: 'Office Hours Update',
    content:
      '<p>Just a quick update: my office hours for this week will be on Wednesday from 2 PM to 4 PM instead of the usual time. Please adjust your schedules accordingly.</p>',
    createdAt: '2024-09-02T11:30:00Z',
    resources: [],
  },
  {
    id: 'post-3',
    authorId: 'user-prof-1',
    title: 'Interesting External Resource',
    content:
      "<p>I came across this excellent resource from NIST on quantum physics that provides a great high-level overview of some of the topics we'll be covering. You can find the link below. This is optional reading but highly recommended for those who want to build a stronger foundational understanding.</p>",
    createdAt: '2024-09-04T15:00:00Z',
    resources: [resources[3]],
  },
];

// Simulate fetching data with a delay
export const getPosts = async (): Promise<Post[]> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(posts.map(p => ({...p, comments: comments.filter(c => c.postId === p.id)}))), 50)
  );
};

export const getPostById = async (id: string): Promise<Post | undefined> => {
  return new Promise((resolve) =>
    setTimeout(() => resolve(posts.map(p => ({...p, comments: comments.filter(c => c.postId === p.id)})).find((post) => post.id === id)), 50)
  );
};

export const getUsers = async (): Promise<User[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(users), 50));
};

export const getUserById = async (id: string): Promise<User | undefined> => {
    return new Promise((resolve) =>
        setTimeout(() => resolve(users.find((user) => user.id === id)), 50)
    );
};
