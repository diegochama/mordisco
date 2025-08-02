const firebaseConfig = {
  apiKey: "AIzaSyAytRXMVYdYDiaAtt412ZY_agjnls_IcaM",
  authDomain: "futebol-c9100.firebaseapp.com",
  databaseURL: "https://futebol-c9100-default-rtdb.firebaseio.com/",
  projectId: "futebol-c9100",
  storageBucket: "futebol-c9100.appspot.com",
  messagingSenderId: "435286277055",
  appId: "1:435286277055:web:1b77b7509e730d3f44ff0a"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();