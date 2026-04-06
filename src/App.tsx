import "./App.css"
import { useCreatePostMutation, useGetPostsQuery } from "./entitites/posts/api/postApi";
import PostList from "./entitites/posts/ui/PostList"
import { useGetUsersQuery } from "./entitites/user/api/userApi";
import UsersList from "./entitites/user/ui/UsersList";

export const App = () => {
  const { data: posts, isLoading: isPostsLoading } = useGetPostsQuery();
  const { data: users, isLoading: isUsersLoading } = useGetUsersQuery();
  const [createPost] = useCreatePostMutation()

  const createPostHandler = () => {
    void createPost({
      userId: Date.now(),
      title: "New Post",
      body: "New Post Body",
    })
  }

  return (
    <div className="App container">
      <PostList posts={posts || []} isLoading={isPostsLoading} createPostHandler={createPostHandler} />
      <UsersList users={users || []} isLoading={isUsersLoading} />
    </div>
  );
};
