import { useShowShowLoader } from "../../../shared/hooks/useShowShowLoader";
import { IPost } from "../model/Posts";

type PostListProps = {
  posts: IPost[];
  isLoading: boolean;
  createPostHandler: () => void;
};

export default function PostList({ posts, isLoading, createPostHandler }: PostListProps) {
  const loader = useShowShowLoader({ isLoading })
  
  return (
    loader ?? (
      <div>
        <h2>Posts</h2>
        <button onClick={createPostHandler}>Add Post</button>
        <ul>
          {posts?.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      </div>
    )
  )
}