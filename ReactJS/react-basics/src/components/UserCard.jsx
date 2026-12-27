import img1 from "../assets/hero.png"
import "./UserCard.css"

function UserCard({ personName, email }) { /// props

    return (
        <div className="user-card">
            <img src={img1} alt="" />
            <h2>{personName}</h2>
            <h2>{email}</h2>
        </div>

    )
}

export default UserCard