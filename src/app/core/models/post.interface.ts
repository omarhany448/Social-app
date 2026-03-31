export interface Post {
  image: any;
  _id: string;
  body: string;
  privacy: string;
  user: User;
  sharedPost: null;
  likes: any[];
  isLiked?: boolean;
  createdAt: string;
  commentsCount: number;
  topComment: null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}

export interface User {
  user: any;
  _id: string;
  name: string;
  username: string;
  photo: string;
  cover?: string;
  email?: string;
}