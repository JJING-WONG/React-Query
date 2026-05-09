import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchPosts = async () => {
  const response = await axios.get(BASE_URL);

  return response.data.slice(0, 5);
};

export const createPost = async (newPost) => {
  const response = await axios.post(BASE_URL, newPost);

  return response.data;
};