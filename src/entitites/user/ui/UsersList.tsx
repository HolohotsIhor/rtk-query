import { useShowShowLoader } from "../../../shared/hooks/useShowShowLoader";
import { IUser } from "../model/User";

type UsersListProps = {
  users: IUser[];
  isLoading: boolean;
};

export default function UsersList({ users, isLoading }: UsersListProps) {
  const loader = useShowShowLoader({ isLoading })
  
  return (
    loader ?? (
      <div>
        <h2>Users</h2>
        <ul>
          {users?.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
    )
  )
}