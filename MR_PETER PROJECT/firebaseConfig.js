  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDzhK8J6OiizGQE67tKt-Ho_WE7pDwwXpw",
    authDomain: "shophere-cd72b.firebaseapp.com",
    projectId: "shophere-cd72b",
    storageBucket: "shophere-cd72b.firebasestorage.app",
    messagingSenderId: "285680063959",
    appId: "1:285680063959:web:e22863c405d3b08c162792"
  };

  // Initialize Firebase
  export const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);