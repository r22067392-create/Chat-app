import React, { useState } from 'react';
import UserList from './UserList';
import ChatWindow from './ChatWindow';
import { dummyUsers } from '../data/dummyUsers';
import '../components/Home.css';

function Home() {
  const [selectedUser, setSelectedUser] = useState(dummyUsers[0]);

  return (
    <div className="home-container">
      <div className="sidebar">
        <h3>Contacts</h3>
        <UserList users={dummyUsers} onSelect={setSelectedUser} selectedUser={selectedUser} />
      </div>
      <div className="chat-area">
        <ChatWindow user={selectedUser} />
      </div>
    </div>
  );
}

export default Home;