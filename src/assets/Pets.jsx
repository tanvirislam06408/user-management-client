import React, { use, useState } from 'react';

const Pets = ({catPromise}) => {
    const initialValue=use(catPromise);
    const [catPromis,setCatPromis]=useState(initialValue);

    const handleSubmit=(e)=>{
        e.preventDefault();
        const name = e.target.name.value;
        const price=e.target.price.value;
        const pets={
            name,price
        }
        console.log(pets);
        fetch('http://localhost:3000/pets',{
            method: "POST",
            headers:{
                'content-type': 'application/json'
            },
            body: JSON.stringify(pets)
        })
        .then(res=>res.json())
        .then(data=>{
            const newPet=[...catPromis,data];

            setCatPromis(newPet)
            
        })
        
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input name='name' type="text" /> <br />
                <input name='price' type="text" /><br />
                <input type="submit" value="Add pet" />
            </form>
            {
                catPromis.map(cat=><p key={cat.name}>{cat.name} : {cat.price}</p>)
            }
        </div>
    );
};

export default Pets;