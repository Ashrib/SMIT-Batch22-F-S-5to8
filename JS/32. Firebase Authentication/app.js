import { getAuth, onAuthStateChanged, signInWithEmailAndPassword } from "./firebaseConfig.js";

const auth = getAuth();

onAuthStateChanged(auth, (user) => {
  if (user) {
    
    const uid = user.uid;
    console.log("user logged in")
    console.log(user)
    window.location.replace("dashboard.html")  /// dashboard page
} else {
      console.log("user not logged in");
  }
});




let signinUser = async () => {
    try {
        await signInWithEmailAndPassword(auth, "abc@xyz.com", "123456")
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log("login successfully => ", user)
            });

    } catch (error) {
        console.error(error);
    }
}

document.querySelector("#siginUser-btn").addEventListener("click", () => signinUser())