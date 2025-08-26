import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';

// Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyA5aIlM8OfydN-UFG7W1EDXumcer_7T1lc",
    authDomain: "jumia-83acd.firebaseapp.com",
    projectId: "jumia-83acd",
    storageBucket: "jumia-83acd.firebasestorage.app",
    messagingSenderId: "1029776681888",
    appId: "1:1029776681888:web:9b7f9ca170de74966052c5"
  };

  // Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Get the Auth instance
 export const auth = getAuth(app);

// Now you can use the 'auth' object for authentication operations
