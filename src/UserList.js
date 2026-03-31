import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [listOfUsers, setListOfUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="user-list-container">
      <h1 className="title">👥 User Directory</h1>
      <p className="subtitle">{listOfUsers.length} users loaded from JSONPlaceholder</p>
      <div className="user-grid">
        {listOfUsers.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">{user.name.charAt(0)}</div>
            <div className="user-info">
              <h2 className="user-name">{user.name}</h2>
              <p className="user-username">@{user.username}</p>
              <p className="user-detail">📧 {user.email}</p>
              <p className="user-detail">📞 {user.phone}</p>
              <p className="user-detail">
                🌐{" "}
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {user.website}
                </a>
              </p>
              <p className="user-detail">
                🏢 {user.company.name}
              </p>
              <p className="user-detail">
                📍 {user.address.city}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
