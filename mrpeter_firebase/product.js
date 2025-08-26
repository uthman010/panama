import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { app } from "./firebaseConfig.js";

  // Initialize Firebase
//   const addDoc = {}
  const DB = getFirestore(app)
  const productColRef = collection (DB, "products")
  const userColRef = collection (DB, "users")

  const product = {
  "name": "Wireless Noise-Canceling Headphones",
  "price": 199.99,
  "description": "High-quality over-ear headphones with active noise cancellation, 30-hour battery life, and Bluetooth 5.0 connectivity.",
  "createdAt": "2025-06-19T10:30:00Z",
   "isNegotiable": false,
   "seller": "ltgoy87o76ryf7eityk5rd75"
}
const addProductBtn = document.getElementById("add-product-btn")

//ADD PRODUCT
const addNewProduct = async ()=>{
    console.log("Adding new product...");
    product.createdAt = Date.now()

    try {
        const DocRef = await addDoc(productColRef, product)
        console.log(DocRef.id)
    } catch (error) {
        console.log(error)    
    } finally{
        console.log("Done!");
        
    }
    
}

addProductBtn.addEventListener("click", addNewProduct)