
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvcZCsVzy1kQ925oCTLwOjbENKMSHKO80",
  authDomain: "temu-web-f1da9.firebaseapp.com",
  projectId: "temu-web-f1da9",
  storageBucket: "temu-web-f1da9.firebasestorage.app",
  messagingSenderId: "543983632039",
  appId: "1:543983632039:web:a054736d20eb69c974a582"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const signup = async () => {
  console.log("Signing up...");
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, "thadeusjason@gmail.com", "123456")
    const user = await userCredential.user
    console.log(user);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Done!");

  }

}

const signUpFormEl = document.getElementById("sign-up")
console.log(signUpFormEl);


signUpFormEl.addEventListener("submit", (e) => {
  e.preventDefault()
  console.log('hkj');

  signup()
})