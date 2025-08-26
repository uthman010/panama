  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
  import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDvcZCsVzy1kQ925oCTLwOjbENKMSHKO80",
    authDomain: "temu-web-f1da9.firebaseapp.com",
    projectId: "temu-web-f1da9",
    storageBucket: "temu-web-f1da9.firebasestorage.app",
    messagingSenderId: "543983632039",
    appId: "1:543983632039:web:a054736d20eb69c974a582"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app)

try {
  const userCredential = await signInWithEmailAndPassword(auth, emailInputEl.value, passwordInputEl.value)
  const user = userCredential.user
  if (user) {
    alert("Welcome")
    // window.location.href = "../dashboard/dashboard.html"
  }
} catch (error) {
  console.log(error)
  console.log(error.code)

}

  finally {
    console.log("Done!");
    
  }

  const signinFormEl = document.getElementById("signin-form")
console.log(signinFormEl);


signinFormEl.addEventListener("submit", (e) => {
  e.preventDefault()

  signin()
})
  
