import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from "./firebaseConfig.js";

const auth = getAuth();

const googleProvider = new GoogleAuthProvider();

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
        await signInWithEmailAndPassword(auth, "user13@abc.com", "123456")
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log("login successfully => ", user);
            });

    } catch (error) {
        console.error(error);
    }
}


/// Google SignIn
let googleSignIn = async () => {
    try {
        signInWithPopup(auth, googleProvider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;
                // IdP data available using getAdditionalUserInfo(result)
                // ...
            })

    } catch (error) {
        console.error(error)
    }
}



document.querySelector("#siginUser-btn").addEventListener("click", () => signinUser())
document.querySelector("#siginGoogle-btn").addEventListener("click", () => googleSignIn())

