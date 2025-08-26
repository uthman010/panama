import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

import { getFirestore, collection, addDoc, doc, getDoc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { app } from "./firebaseConfig.js";

const DB = getFirestore (app);
const auth = getAuth (app);

const orderBtn = document.getElementById("add-order-btn")
let currentUser

 const db = onAuthStateChanged(auth,(user)=>{
    if (user) {
        currentUser = user
    } else {
        alert("No user");
        window.location.href = "./Signin/Signin.html";
    }
});

const addNewOrder = async()=>{
    console.log("adding...")
    const order = {
        product: {name:"Off-White shirt",price: 4000, category: "fashion"},
        quantity: 7,
        total: 7 * 9000,
    }
    try {
        const DocRef = await addDoc (orderColRef,orderColRef)
        console.log(DocRef.id);
        
    } catch (error) {
        console.log(error);
        
    }
    
}
orderBtn.addEventListener("click", addNewOrder)