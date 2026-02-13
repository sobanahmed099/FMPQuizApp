// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getDatabase } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAIUquaXpb-8we0LxlBv5daXUVj2MmtJ6o",
    authDomain: "fmpquizapp-8dad5.firebaseapp.com",
    projectId: "fmpquizapp-8dad5",
    storageBucket: "fmpquizapp-8dad5.firebasestorage.app",
    messagingSenderId: "130857361301",
    appId: "1:130857361301:web:02a1afff598b16229d209c"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db =  getDatabase(app)

  window.db = db;