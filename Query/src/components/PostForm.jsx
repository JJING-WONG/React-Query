import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createPost } from "../api/posts";

function PostForm() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });

      alert("게시글이 추가되었습니다.");

      setTitle("");
      setBody("");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      title,
      body,
      userId: 1,
    });
  };

  return (
    <form
		  onSubmit={handleSubmit}
		  className="form-container"
		>
		  <h2 className="form-title">게시글 작성</h2>
		
		  <input
		    className="input"
		    type="text"
		    placeholder="제목 입력"
		    value={title}
		    onChange={(e) => setTitle(e.target.value)}
		  />
		
		  <textarea
		    className="textarea"
		    placeholder="내용 입력"
		    value={body}
		    onChange={(e) => setBody(e.target.value)}
		  />
		
		  <button
		    type="submit"
		    className="button"
		  >
		    게시글 추가
		  </button>
		</form>
  );
}

export default PostForm;