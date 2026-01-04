

import './App.css'
import Pets from './assets/Pets';
import Users from './Users';

const promise = fetch('http://localhost:3000/users').then(res => res.json());
const catPromise=fetch('http://localhost:3000/pets').then(res=>res.json());
function App() {


  return (
    <>
      <h1>User Management Application</h1>
     <Pets catPromise={catPromise}></Pets>
     <Users promise={promise}></Users>
    </>
  )
}

export default App
