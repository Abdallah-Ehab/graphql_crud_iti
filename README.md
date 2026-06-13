# GraphQL Lab — User, Post, Comment API

A simple GraphQL API built with Apollo Server v5 using in-memory data storage.

## Setup

```bash
npm install
node index.js
```

Server starts at **http://localhost:4000** — open in browser for Apollo Sandbox IDE.

## Schema

### Types

- **User** — `id`, `name`, `email`, `posts`
- **Post** — `id`, `title`, `content`, `author`, `comments`
- **Comment** — `id`, `text`, `author`, `post`

### Queries

| Query | Returns |
|---|---|
| `getAllUsers` | All users |
| `getUserById(id)` | Single user |
| `getAllPosts` | All posts |
| `getPostById(id)` | Single post |
| `getAllComments` | All comments |
| `getCommentById(id)` | Single comment |
| `getPostsByUser(userId)` | Posts by a user |
| `getUserByPostId(postId)` | Author of a post |
| `getCommentsByPost(postId)` | Comments on a post |
| `getPostByCommentId(commentId)` | Post of a comment |

### Mutations

| Mutation | Action |
|---|---|
| `addUser(name, email)` | Create user |
| `updateUser(id, name?, email?)` | Update user |
| `deleteUser(id)` | Delete user |
| `addPost(title, content, authorId)` | Create post |
| `updatePost(id, title?, content?)` | Update post |
| `deletePost(id)` | Delete post |
| `addComment(text, authorId, postId)` | Create comment |
| `updateComment(id, text?)` | Update comment |
| `deleteComment(id)` | Delete comment |

## Example Queries

```graphql
{
  getAllUsers {
    id
    name
    posts {
      title
      comments {
        text
        author { name }
      }
    }
  }
}
```

```graphql
mutation {
  addPost(title: "Hello", content: "World", authorId: "1") {
    id
    title
    author { name }
  }
}
```
