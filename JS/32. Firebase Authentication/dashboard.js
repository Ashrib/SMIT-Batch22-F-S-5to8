import { getAuth, onAuthStateChanged } from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
  if (user) {
    
    const uid = user.uid;
    console.log("user logged in")
    console.log(user)
    // ...
} else {
      console.log("user not logged in");
      window.location.replace("index.html")  /// login page
  }
});