import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { app } from "./firebaseConfig.js";

alert("welcome to this website")

const DB = getFirestore (app)
const productColRef = collection (DB , "goods")
const userColRef = collection (DB, "users")

const product = {
  "name": "Samsung Galaxy S23 Ultra",
  "createdAt": "2025-06-21T10:30:00Z",
  "isNegotiatable": true,
  "description": "Flagship smartphone with a 6.8-inch AMOLED display, Snapdragon 8 Gen 2 processor, 200MP camera, and 5000mAh battery. Excellent for photography, gaming, and productivity.",
  "price": 1099.99
}
const addProductBtn = document.getElementById("add-good-btn")

const addNewGoods = async ()=>{
    console.log("New product added successfully...");
    product.createdAt = Date.now ()

    try {
        const DocRef = await addDoc ( productColRef, product)
        console.log(DocRef.id);
        
    } catch (error) {
        console.log(error);
        
    }finally{
        console.log("Done!");
        
    }
    
}

addProductBtn.addEventListener("click", addNewGoods)