import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged } from "./firebaseConfig.js";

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


let validateForm = ()=>{

    // if()
    // if()
    // if() errr
        // return false
    // if()

    return true

}

let registerUser = async () => {
    try {

        if(!validateForm()){
            alert("fill the form correctly")
            return
        }

        await createUserWithEmailAndPassword(auth, "citora9296@dcodesign.com", "123456")
            .then((userCredential) => {
                const user = userCredential.user;
                console.log("user successfully created => ", user);
            });
           
    } catch (error) {
        console.error(error);
    }
}

document.querySelector("#createUser-btn").addEventListener("click", ()=> registerUser());


