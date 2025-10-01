
// create and initialize your own firebase here
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFnEP0-9jgL84Qi4DhMwZUpm4W3p1hu54",
  authDomain: "blogging-app-6bfc0.firebaseapp.com",
  projectId: "blogging-app-6bfc0",
  storageBucket: "blogging-app-6bfc0.firebasestorage.app",
  messagingSenderId: "412821445215",
  appId: "1:412821445215:web:268dcb38b3a9ed35c5d9ea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;