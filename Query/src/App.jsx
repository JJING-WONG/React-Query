import "./index.css";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  return (
    <div className="container">
      <h1 className="main-title">
        React Query 게시판
      </h1>

      <PostForm />
      <PostList />
    </div>
  );
}

export default App;