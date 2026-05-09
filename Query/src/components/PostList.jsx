import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/posts";

function PostList() {
  const {
    data: posts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) {
  return <h2 className="message">로딩 중...</h2>;
}

if (isError) {
	  return <h2 className="message">에러가 발생했습니다.</h2>;
	}
	
	return (
	  <div>
	    <h1 className="post-list-title">
	      게시글 목록
	    </h1>
	
	    {posts.map((post) => (
	      <div
	        key={post.id}
	        className="post-card"
	      >
	        <h3 className="post-title">
	          {post.title}
	        </h3>
	
	        <p className="post-body">
	          {post.body}
	        </p>
	      </div>
	    ))}
	  </div>
	);
}

export default PostList;