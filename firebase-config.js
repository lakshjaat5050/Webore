
const firebaseConfig = {
  apiKey: "AIzaSyBYVKTj7QFbVK-P-H8tRmn1mcOa1Mm1asM",
  authDomain: "weblegent.firebaseapp.com",
  projectId: "weblegent",
  storageBucket: "weblegent.firebasestorage.app",
  messagingSenderId: "470517212687",
  appId: "1:470517212687:web:e9b5c4bfd4cb7ad369657a",
  measurementId: "G-LCT80NCPF7"
};

firebase.initializeApp(firebaseConfig);

window.auth = firebase.auth();
window.db = firebase.firestore();
