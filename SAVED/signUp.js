
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
  import { getAuth,signUpWithEmailAndPAssword } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";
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

  const auth = getAuth()

  const db = getfirestore()

  const signUP = signUpWithEmailAndPAssword



document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Clear previous errors
    document.getElementById('firstnameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('passwordError').innerText = '';
    document.getElementById('confirmPasswordError').innerText = '';

    let isValid = true;

    // First Name validation
    const firstname = document.getElementById('firstname').value;
    if (firstname === '') {
        document.getElementById('firstnameError').innerText = 'First Name is required';
        isValid = false;
    }
    console.log(firstname);
    

    // Email validation
    const email = document.getElementById('email').value;
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!email.match(emailPattern)) {
        document.getElementById('emailError').innerText = 'Please enter a valid Gmail address';
        isValid = false;
    }
    console.log(email);
    
    // Password validation
    const password = document.getElementById('password').value;
    if (password.length < 6) {
        document.getElementById('passwordError').innerText = 'Password must be at least 6 characters';
        isValid = false;
    }
    console.log(password);
    
    // Confirm Password validation
    const confirmPassword = document.getElementById('confirmPassword').value;
    if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').innerText = 'Passwords do not match';
        isValid = false;
    }
    console.log(confirmPassword);
    

    // If all validations are successful, you can proceed
    if (isValid) {
        alert('Form submitted successfully!');
    }
});