import { initializeApp }
from
"https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";

import {
getFirestore,
doc,
getDoc,
updateDoc,
collection,
addDoc,
getDocs,
deleteDoc
}
from
"https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const firebaseConfig = {

apiKey:"AIzaSyBNBIWZS11gOVb7AdO-aNiWil98hMgn7-E",

authDomain:"siuh-368d0.firebaseapp.com",

projectId:"siuh-368d0",

storageBucket:"siuh-368d0.firebasestorage.app",

messagingSenderId:"266122174767",

appId:"1:266122174767:web:8155511e01feeddf5a81da"

};

const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

export {
db,
doc,
getDoc,
updateDoc,
collection,
addDoc,
getDocs,
deleteDoc
};