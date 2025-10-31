import React from 'react';
import '../components/Home.css'; // Assuming styles are here

function UserList({ users, onSelect, selectedUser }) {
  return (
    <ul className="user-list">
      {users.map((user) => (
        <li
          key={user.id}
          className={`user-item ${selectedUser.id === user.id ? 'active' : ''}`}
          onClick={() => onSelect(user)}
        >
          <div className="avatar-circle">{user.name.charAt(0)}</div>
          <span>{user.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default UserList;