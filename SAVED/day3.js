  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
  import {getFirestore, addDoc, collection} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js"
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyADbA_EJybn3qCBB4n9mUHcQMAca64IDRs",
    authDomain: "blog-84f1e.firebaseapp.com",
    projectId: "blog-84f1e",
    storageBucket: "blog-84f1e.firebasestorage.app",
    messagingSenderId: "552353431175",
    appId: "1:552353431175:web:722724d66c692e299ac222"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
// Initialize Firestore
const db = getFirestore(app)
const colRef = collection(db, "User");

addSignUpForm.addEventListener("submit", UploadSign)
async function UploadSign(e) {
  e.preventDefault()
  let signDetails = {
    name: addSignUpForm.username.value.trim(),
    email: addSignUpForm.email.value.trim(),
    dob: addSignUpForm.dob.value.trim(),
    password: addSignUpForm.password.value.trim()
  }

  try {
    const docRef = await addDoc(colRef, signDetails)
    console.log(docRef);
    alert("SignUp created successfully")
    
  } catch (error) {
    console.log(error);
    
  }
}