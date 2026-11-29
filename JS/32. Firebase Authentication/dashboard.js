import { deleteUser, getAuth, onAuthStateChanged, sendPasswordResetEmail, signOut } from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
  if (user) {

    const uid = user.uid;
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
      console.log("user account deleted!")
    })
  } catch (error) {
    console.error(error)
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


