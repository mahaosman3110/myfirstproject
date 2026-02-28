import React, { useEffect, useState } from 'react'
import './Users.css'
const Users = () => {
const [users,setUsers]=useState([]);
useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/users')
    .then (res=> res.json())
    .then (data=> setUsers(data));
},[]);

  return (
    <div>
      <h3> Users List({users.length})</h3>
         <button onClick={()=>window.location.reload()} className='btn'>Reload Data
   </button>
      <div className="container">
      {users.map((user)=>(
        <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p> <b>Username</b>:{user.username}</p>
            <p> <b>Email</b>:{user.email}</p>
         </div>


      ))}
      </div>
    </div>
);
}
export default Users
