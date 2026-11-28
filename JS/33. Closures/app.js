
/// closure
let outer = ()=>{
    let username = "john";
    let inner = ()=>{
        console.log(username)
    }

    return inner;
}


let getUser = outer();
getUser();  ////inner call



let counter = ()=>{  /// outer
    let count = 0;
   
    return () =>{  //// inner
        count++;
        console.log(count);
    }

}

let increment = counter()

increment()
increment()
increment()




let createUser = ()=>{
    let userEmail = "abc@abc.com"; ///private


    return {
        login(email){
            userEmail = email
        },
        logout(){
            userEmail = null;
        },
        getUser(){
            console.log(`logged in user ${userEmail}`)
        }
    }
}


let auth = createUser()

auth.getUser()

auth.login('user1@abc.com')
auth.getUser()













