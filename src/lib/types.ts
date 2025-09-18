export interface User {
  id: string;
  name: string;
  email: string;
  role: 'professor' | 'student';
  avatarUrl: string;
}

export interface Resource {
  id: string;
  name: string;
  type: 'pdf' | 'slide' | 'reading' | 'link';
  url: string; // For downloads or external links
  dataUri?: string; // For AI conversion
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  title: string;
  content: string;
  createdAt: string;
  resources: Resource[];
  comments: Comment[];
}
