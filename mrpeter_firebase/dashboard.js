 import { getAuth, onAuthStateChanged,signOut } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { app } from "./firebaseConfig.js";
//  import { app } from "./firebaseConfig.js";
// alert("fgd")
const auth = getAuth(app)
const greetingEl = document.getElementById("greeting")
const logOutBtn = document.getElementById("logout-btn")

onAuthStateChanged(auth, (user)=>{
    if (user) {
        console.log(user.email)
        greetingEl.textContent = `Hello, ${user.email}`
   } else{
        window.location.href = "./Signin.html"
    }
})

const handlelogout = async ()=>{
    console.log("Logging out...")
    try {
        await signOut (auth)
    } catch (error) {
        console.log(error)
        
    }
    
}

logOutBtn.addEventListener("click", handlelogout)
console.log(logOutBtn);
