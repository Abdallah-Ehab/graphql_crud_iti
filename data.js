const users = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
  { id: "3", name: "Charlie", email: "charlie@example.com" },
];

const posts = [
  { id: "1", title: "First Post", content: "Content of first post", authorId: "1" },
  { id: "2", title: "Second Post", content: "Content of second post", authorId: "1" },
  { id: "3", title: "Third Post", content: "Content of third post", authorId: "2" },
];

const comments = [
  { id: "1", text: "Great post!", authorId: "2", postId: "1" },
  { id: "2", text: "Thanks!", authorId: "1", postId: "1" },
  { id: "3", text: "Nice work", authorId: "3", postId: "2" },
  { id: "4", text: "Interesting thoughts", authorId: "1", postId: "3" },
];

export { users, posts, comments };
