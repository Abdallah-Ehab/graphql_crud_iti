import { users, posts, comments } from "./data.js";

let nextId = { user: 4, post: 4, comment: 5 };

export const resolvers = {
  User: {
    posts(parent) {
      return posts.filter((p) => p.authorId === parent.id);
    },
  },
  Post: {
    author(parent) {
      return users.find((u) => u.id === parent.authorId);
    },
    comments(parent) {
      return comments.filter((c) => c.postId === parent.id);
    },
  },
  Comment: {
    author(parent) {
      return users.find((u) => u.id === parent.authorId);
    },
    post(parent) {
      return posts.find((p) => p.id === parent.postId);
    },
  },

  Query: {
    getAllUsers: () => users,
    getUserById: (_, { id }) => users.find((u) => u.id === id),
    getAllPosts: () => posts,
    getPostById: (_, { id }) => posts.find((p) => p.id === id),
    getAllComments: () => comments,
    getCommentById: (_, { id }) => comments.find((c) => c.id === id),
    getPostsByUser: (_, { userId }) =>
      posts.filter((p) => p.authorId === userId),
    getUserByPostId: (_, { postId }) => {
      const post = posts.find((p) => p.id === postId);
      return post ? users.find((u) => u.id === post.authorId) : null;
    },
    getCommentsByPost: (_, { postId }) =>
      comments.filter((c) => c.postId === postId),
    getPostByCommentId: (_, { commentId }) => {
      const comment = comments.find((c) => c.id === commentId);
      return comment ? posts.find((p) => p.id === comment.postId) : null;
    },
  },

  Mutation: {
    addUser: (_, { name, email }) => {
      const user = { id: String(nextId.user++), name, email };
      users.push(user);
      return user;
    },
    updateUser: (_, { id, name, email }) => {
      const user = users.find((u) => u.id === id);
      if (!user) return null;
      if (name !== undefined) user.name = name;
      if (email !== undefined) user.email = email;
      return user;
    },
    deleteUser: (_, { id }) => {
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return false;
      users.splice(idx, 1);
      return true;
    },
    addPost: (_, { title, content, authorId }) => {
      const post = { id: String(nextId.post++), title, content, authorId };
      posts.push(post);
      return post;
    },
    updatePost: (_, { id, title, content }) => {
      const post = posts.find((p) => p.id === id);
      if (!post) return null;
      if (title !== undefined) post.title = title;
      if (content !== undefined) post.content = content;
      return post;
    },
    deletePost: (_, { id }) => {
      const idx = posts.findIndex((p) => p.id === id);
      if (idx === -1) return false;
      posts.splice(idx, 1);
      return true;
    },
    addComment: (_, { text, authorId, postId }) => {
      const comment = {
        id: String(nextId.comment++),
        text,
        authorId,
        postId,
      };
      comments.push(comment);
      return comment;
    },
    updateComment: (_, { id, text }) => {
      const comment = comments.find((c) => c.id === id);
      if (!comment) return null;
      if (text !== undefined) comment.text = text;
      return comment;
    },
    deleteComment: (_, { id }) => {
      const idx = comments.findIndex((c) => c.id === id);
      if (idx === -1) return false;
      comments.splice(idx, 1);
      return true;
    },
  },
};
