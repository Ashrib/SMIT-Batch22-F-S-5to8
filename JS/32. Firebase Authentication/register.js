import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, addDoc, collection, db } from "./firebaseConfig.js";

const auth = getAuth();
let isRegisterState = false;


onAuthStateChanged(auth, (user) => {   /// observe
    if (user) {

        const uid = user.uid;
        console.log("user logged in")
        console.log(user)

        if (!isRegisterState) {

            window.location.replace("dashboard.html")  /// dashboard page
        }

    } else {
        console.log("user not logged in");
    }
});


let validateForm = () => {

    // if()
    // if()
    // if() errr
    // return false
    // if()

    return true

}

let registerUser = async () => {
    try {
        isRegisterState = true;
        if (!validateForm()) {
            alert("fill the form correctly")
            return
        }

        /// new account create 
        await createUserWithEmailAndPassword(auth, "user14@abc.com", "123456")
            .then(async (userCredential) => {
                const user = userCredential.user;

                /// post method (body)
                //// { }

                // web JSON
                // store user's data in firstore (db)
                await addDoc(collection(db, "users"), { /// user data
                    displayName: user?.displayName || null,
                    email: user?.email,
                    contact: user?.phoneNumber,
                    user_id: user?.uid,   //// primary key
                })

                isRegisterState = false;

                console.log("user data successfully stored in db.")
                console.log("user successfully created => ", user);

                /// navigate to dashboard
                window.location.replace("dashboard.html")  /// dashboard page
            });

    } catch (error) {
        console.error(error);
    }
}

document.querySelector("#createUser-btn").addEventListener("click", () => registerUser());



