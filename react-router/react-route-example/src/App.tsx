import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  useParams,
} from "react-router";

interface Post {
  [slug: string]: {
    title: string;
    description: string;
  };
}

const blogPosts: Post[] = [
  {
    "first-blog-post": {
      title: "First Blog Post",
      description: "Lorem ipsum dolor sit amet, consectetur adip.",
    },
  },

  {
    "second-blog-post": {
      title: "Second Blog Post",
      description: "Hello React Router v6",
    },
  },
];

function Home() {
  return (
    <div>
      <h2>Home View</h2>
      <p>This is the Home page(view).</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About</h2>
      <p>This is the About Us page(view)</p>
    </div>
  );
}

function Posts() {
  return (
    <div>
      <h2>Blog</h2>
      <Outlet />
    </div>
  );
}

function PostsList() {
  return (
    <ul>
      {blogPosts.map((post) => {
        const key = Object.keys(post)[0];
        return (
          <li key={key}>
            <NavLink to={key}>{post[key].title}</NavLink>
          </li>
        );
      })}
    </ul>
  );
}

function Post() {
  const { slug } = useParams();
  const post =
    slug ? blogPosts.find((blogPost) => slug in blogPost)?.[slug] : null;

  if (!post) {
    return <p>The blog post you are looking for does not exist.</p>;
  }

  const { title, description } = post;
  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function NoMatch() {
  return (
    <div>
      <h2>404: Page Not Found!</h2>
      <p>Oops! a 404 page(view)</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            padding: 5,
            ...(isActive ? { color: "red" } : {}),
          })}>
          Home
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            padding: 5,
            ...(isActive ? { color: "red" } : {}),
          })}>
          About
        </NavLink>
        <NavLink
          to="/posts"
          style={({ isActive }) => ({
            padding: 5,
            ...(isActive ? { color: "red" } : {}),
          })}>
          Posts
        </NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostsList />} />
          <Route path=":slug" element={<Post />} />
        </Route>
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
