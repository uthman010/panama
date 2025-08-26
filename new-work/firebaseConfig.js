// firebase.js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyA5aIlM8OfydN-UFG7W1EDXumcer_7T1lc",
  authDomain: "jumia-83acd.firebaseapp.com",
  projectId: "jumia-83acd",
  storageBucket: "jumia-83acd.firebasestorage.app",
  messagingSenderId: "1029776681888",
  appId: "1:1029776681888:web:9b7f9ca170de74966052c5"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
