import {
    getFirestore,
    collection,
    addDoc,
    doc,
    getDocs,
    deleteDoc,
    updateDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js"
import { app } from "./firebaseConfig.js"

const DB = getFirestore(app)
const auth = getAuth(app)
userColRef = collection(DB, "user")
let currentuser;

const welcomeEl = document.getElementById("welcome-message")
const usernameEl = document.getElementById("username")
const userEmail = document.getElementById("user-email")