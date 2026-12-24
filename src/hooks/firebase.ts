// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsEZ_H1LgbLgInHYMqie1MYTPQyGP36ak",
  authDomain: "web-project-8ba38.firebaseapp.com",
  projectId: "web-project-8ba38",
  storageBucket: "web-project-8ba38.firebasestorage.app",
  messagingSenderId: "521024714973",
  appId: "1:521024714973:web:3935abdaad28baac778334",
  measurementId: "G-57761K6ME1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);