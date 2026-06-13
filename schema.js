export const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
  }

  type Comment {
    id: ID!
    text: String!
    author: User!
    post: Post!
  }

  type Query {
    getAllUsers: [User!]!
    getUserById(id: ID!): User
    getAllPosts: [Post!]!
    getPostById(id: ID!): Post
    getAllComments: [Comment!]!
    getCommentById(id: ID!): Comment
    getPostsByUser(userId: ID!): [Post!]!
    getUserByPostId(postId: ID!): User
    getCommentsByPost(postId: ID!): [Comment!]!
    getPostByCommentId(commentId: ID!): Post
  }

  type Mutation {
    addUser(name: String!, email: String!): User!
    updateUser(id: ID!, name: String, email: String): User!
    deleteUser(id: ID!): Boolean!
    addPost(title: String!, content: String!, authorId: ID!): Post!
    updatePost(id: ID!, title: String, content: String): Post!
    deletePost(id: ID!): Boolean!
    addComment(text: String!, authorId: ID!, postId: ID!): Comment!
    updateComment(id: ID!, text: String): Comment!
    deleteComment(id: ID!): Boolean!
  }
`;
