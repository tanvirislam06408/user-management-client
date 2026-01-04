import React, { use, useState } from 'react';

const Users = ({promise}) => {
    const initialUser=use(promise);
    const [users,setUser]=useState(initialUser);
    const handleSubmit=(e)=>{
        e.preventDefault();
        const name=e.target.name.value;
        const email=e.target.email.value;
        const adUser={name,email}
        console.log(adUser);
        // create user in server

        fetch('http://localhost:3000/users',{
            method: 'POST',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify(adUser)
        })
        .then(res=>res.json())
        .then(data=>{
            const newUsers=[...users,data]
            setUser(newUsers);
            e.target.reset();
            
        })
        
    }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input name='name' type="text" />
                <br />
                <input name='email' type="email" />
                <br />
                <input type="submit" value="Add user" />
            </form>
            {
                users.map(user=><p key={user.id}>{user.name}:
                {user.email}</p>)
            }
        </div>
    );
};

export default Users;