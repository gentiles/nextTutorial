import React from "react";
import { fetchUsers } from "../utils/actions";
import DeleteButton from "./DeleteButton";

async function UserLists() {
  const users = await fetchUsers();
  return (
    <div>
      {users.length ? (
        <div>
          {users.map((user) => (
            <h4
              key={user.id}
              className="capitalize flex items-center justify-between bg-gray-100 p-4 rounded mb-2"
            >
              {user.firstName} {user.lastName}
              <DeleteButton id={user.id} />
            </h4>
          ))}
        </div>
      ) : (
        <p> No users found..</p>
      )}
    </div>
  );
}

export default UserLists;
