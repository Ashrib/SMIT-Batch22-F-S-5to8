
import { useState } from 'react';
import './App.css'
import LikeButton from './components/LikeButton'
import UserCard from './components/UserCard'



function App() {
  let users = [
    {
      username: 'user1',
      email: 'user1@gmail.com'
    },
    {
      username: 'user2',
      email: 'user2@gmail.com'
    },
    {
      username: 'user3',
      email: 'user3@gmail.com'
    },
    {
      username: 'user4',
      email: 'user4@gmail.com'
    },
    {
      username: 'user5',
      email: 'user5@gmail.com'
    },
    {
      username: 'user6',
      email: 'user6@gmail.com'
    }
  ]

  let [count, setCount] = useState(0);
  let [theme, setTheme] = useState('light')


  let isAdmin = true;
  let btnClick = () => {
    console.log("clicked")
  }

  let changeThemeHandler = () => {
    (theme == 'light') ? setTheme('dark') : setTheme('light');
  }


  return (
    <div className={theme}>

      <button 
        onClick={changeThemeHandler}
      >{(theme == 'light') ? "Dark" : "Light"}</button>

      <h2>count: {count}</h2>
      <button
        onClick={() => {
          setCount(++count);

          console.log(count);
        }}
      >++</button>


      <br />
      <button
        onClick={() => console.log("clicked")}
      >click here</button>

      {/* {
        (isAdmin) ?
           <>
            <h2>Admin Dashboard</h2>
           </>
          :
          null
      } */}

      {(isAdmin) && <h2>Admin Dashboard</h2>}

      <h2 >hello react</h2>
      <LikeButton />
      {
        users.map((userObj) => <UserCard personName={userObj?.username} email={userObj?.email} />)
      }

    </div>
  )
}


export default App;