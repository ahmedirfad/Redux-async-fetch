import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/actions";

const Users = () => {
  const dispatch = useDispatch();

  const { loading, users, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h2>Users List</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {users.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </div>
  );
};

export default Users;
