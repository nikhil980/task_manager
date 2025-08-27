// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
 import { getAuth } from "firebase/auth"; // <-- THIS LINE IS CRUCIAL

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyArs5KAG6-WZp5dzUWcnCCDrOLKeHZabxI",
  authDomain: "smart-task-manager-app.firebaseapp.com",
  projectId: "smart-task-manager-app",
  storageBucket: "smart-task-manager-app.firebasestorage.app",
  messagingSenderId: "769305434562",
  appId: "1:769305434562:web:ae5f55ccad42b95cb15e5b",
  measurementId: "G-PD4BCXCCB3"
};
// const firebaseConfig = {
//   apiKey: "AIzaSyCenaxQqcuFFuRpnKMQPsDvMbg6EnKTG5w",
//   authDomain: "taskscheduler-b1e54.firebaseapp.com",
//   projectId: "taskscheduler-b1e54",
//   storageBucket: "taskscheduler-b1e54.firebasestorage.app",
//   messagingSenderId: "810224288903",
//   appId: "1:810224288903:web:a6a93b9e27c5e57b246422",
//   measurementId: "G-XDGL4C6497"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCenaxQqcuFFuRpnKMQPsDvMbg6EnKTG5w",
//   authDomain: "taskscheduler-b1e54.firebaseapp.com",
//   projectId: "taskscheduler-b1e54",
//   storageBucket: "taskscheduler-b1e54.firebasestorage.app",
//   messagingSenderId: "810224288903",
//   appId: "1:810224288903:web:a6a93b9e27c5e57b246422",
//   measurementId: "G-XDGL4C6497"
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app); // <-- THIS LINE IS CRUCIAL