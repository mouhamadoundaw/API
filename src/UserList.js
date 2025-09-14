import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération :", error);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">📋 Liste des Utilisateurs</h1>
      <div className="grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="card">
            <h2>{user.name}</h2>
            <p>📧 {user.email}</p>
            <p>📞 {user.phone}</p>
            <p>🌐 {user.website}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
