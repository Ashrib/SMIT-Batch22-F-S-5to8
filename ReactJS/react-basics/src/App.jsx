
import './App.css'
import LikeButton from './components/LikeButton'
import UserCard from './components/UserCard'



function App() {
  let users = [
    {
      username: 'user1',
      email:'user1@gmail.com'
    },
    {
      username: 'user2',
      email:'user2@gmail.com'
    },
    {
      username: 'user3',
      email:'user3@gmail.com'
    },
    {
      username: 'user4',
      email:'user4@gmail.com'
    },
    {
      username: 'user5',
      email:'user5@gmail.com'
    },
    {
      username: 'user6',
      email:'user6@gmail.com'
    }
  ]


  return (
    <div >
      <h2>hello react</h2>
      <LikeButton />
      {
        users.map((userObj) => <UserCard personName={userObj?.username} email={userObj?.email} />)
      }

    </div>
  )
}



export default App
