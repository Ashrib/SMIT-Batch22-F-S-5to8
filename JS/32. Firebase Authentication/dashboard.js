import { collection, db, deleteUser, getAuth, getDocs, onAuthStateChanged, sendPasswordResetEmail, signOut } from "./firebaseConfig.js";

const auth = getAuth();

let allUsers = [];
let currentUserProfile = null;
let current_uid = null;

onAuthStateChanged(auth, (user) => {
  if (user) {

    const uid = user.uid;
    current_uid = uid
    console.log("user logged in")
    console.log(user);

    // let user = auth?.currentUser;
    console.log(user);
    document.querySelector("#acc-email").innerText = user?.email;
    // ...
  } else {
    console.log("user not logged in");
    window.location.replace("index.html")  /// login page
  }
});


//// get user's profile
let getAllUsersData = async()=>{
  try {
    const user =  auth.currentUser;

    let usersDataArray = await getDocs(collection(db, "users"));

    usersDataArray.forEach((doc) => {
      if(doc.data().user_id == current_uid) {
        currentUserProfile = doc.data()
      }
      else{
        allUsers.push(doc.data())
      }

    });

    console.log("other users => ", allUsers)
    console.log("my profile => ", currentUserProfile)
    
  } catch (error) {
   console.error(error)
  }
}

getAllUsersData()





///// logout user
let logoutUser = async () => {
  try {
    await signOut(auth).then(() => {
      // Sign-out successful.
      console.log("successfully sign out")
    })
  } catch (error) {
    console.error(error)
  }
}

///// delete user's account
let deleteAccount = async () => {
  try {
    const user = auth.currentUser;
    await deleteUser(user).then(() => {
      // User deleted.
      console.log("user account deleted!");
    })
  } catch (error) {
    console.error(error);
  }
}


///// reset user's password
let resetPassword = async () => {
  try {
     const user = auth?.currentUser;
    await sendPasswordResetEmail(auth, user?.email)
      .then(() => {
        // Password reset email sent!
        // ..
        console.log("Password reset email sent!")
      })
     
  } catch (error) {
    console.error(error)
  }
}


document.querySelector("#resetPass-btn").addEventListener("click", () => { resetPassword() })
document.querySelector("#logout-btn").addEventListener("click", () => { logoutUser() })
document.querySelector("#deleteAcc-btn").addEventListener("click", () => { deleteAccount() })







