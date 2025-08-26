
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
  import { getAuth, newPassINP } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";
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

changePassBTN.addEventListener("click", changePassword);

async function changePassword() {
    try {
        const newPassword = newPassINP.value;
        await updatePassword(auth.currentUser, newPassword)
        alert("Password has been updated successfully")
    } catch (error) {
        console.log(error);
        
    }
}