# React Frontend for Contentful GraphQL Server

This project is a simple React frontend that connects to a GraphQL server and displays content fetched from Contentful.

The application uses React and Apollo Client to send GraphQL queries and render blog posts.

---

# Overview

The frontend sends GraphQL queries to a backend server.
The backend server retrieves content from Contentful and returns it to the frontend.

Architecture:

```
React Frontend
     |
Apollo Client
     |
GraphQL Server (Node.js)
     |
Contentful CMS
```

---

# Prerequisites

Before starting, make sure you have:

* Node.js (v16 or later)
* npm or yarn
* Running GraphQL server (from the backend project)

The GraphQL server should be running at:

```
http://localhost:4000
```

---

# 1. Create React Application

Create a new React project.

```
npx create-react-app contentful-graphql-client
cd contentful-graphql-client
```

Start the development server:

```
npm start
```

---

# 2. Install Dependencies

Install GraphQL client libraries.

```
npm install @apollo/client graphql
```

Dependencies used:

* @apollo/client → GraphQL client for React
* graphql → GraphQL query language library

---

# 3. Project Structure

```
contentful-graphql-client
│
├── src
│   ├── App.js
│   ├── index.js
│   ├── apolloClient.js
│   └── components
│        └── Posts.js
│
└── package.json
```

---

# 4. Create Apollo Client

Create the following file:

```
src/apolloClient.js
```

Add the following code:

```
import { ApolloClient, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  uri: "http://localhost:4000",
  cache: new InMemoryCache(),
});

export default client;
```

This file configures Apollo Client to connect to the GraphQL server.

---

# 5. Configure React Entry File

Edit the following file:

```
src/index.js
```

Add the ApolloProvider:

```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ApolloProvider } from "@apollo/client";
import client from "./apolloClient";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
);
```

ApolloProvider allows React components to run GraphQL queries.

---

# 6. Create Posts Component

Create a folder:

```
src/components
```

Create the file:

```
src/components/Posts.js
```

Add the following code:

```
import React from "react";
import { gql, useQuery } from "@apollo/client";

const GET_POSTS = gql`
  query {
    posts {
      title
      slug
      body
    }
  }
`;

function Posts() {
  const { loading, error, data } = useQuery(GET_POSTS);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error fetching posts</p>;

  return (
    <div>
      <h2>Blog Posts</h2>

      {data.posts.map((post, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
```

This component sends a GraphQL query and displays blog posts.

---

# 7. Update App Component

Edit the file:

```
src/App.js
```

Add the following code:

```
import React from "react";
import Posts from "./components/Posts";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Contentful Blog</h1>
      <Posts />
    </div>
  );
}

export default App;
```

This renders the posts component in the main application.

---

# 8. Run the Frontend

Start the React development server.

```
npm start
```

Make sure the GraphQL server is also running.

```
node index.js
```

Open the browser:

```
http://localhost:3000
```

The application will fetch blog posts from the GraphQL server and display them.

---

# 9. Example GraphQL Query

The frontend sends the following query to the server.

```
query {
  posts {
    title
    slug
    body
  }
}
```

---

# 10. Expected Output

Example page output:

```
Contentful Blog

Post Title 1
This is the blog content

Post Title 2
Another blog post
```

---

# 11. Troubleshooting

If posts are not displayed, check the following:

1. GraphQL server is running on port 4000
2. React app is running on port 3000
3. Contentful data is published
4. GraphQL query works in the GraphQL playground

---

# Future Improvements

Possible improvements for the project:

* Add React Router for blog detail pages
* Add pagination
* Add loading skeleton UI
* Render Contentful rich text
* Add TypeScript support
* Add SEO optimization
* Add authentication

---

# License

MIT License
