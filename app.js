import {
collection,
getDocs
}
from
"https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
import { db, doc, getDoc } from "./firebase.js";

let taps = 0;

const logo = document.getElementById("logo");
const popup = document.getElementById("loginPopup");

logo.addEventListener("click", () => {

    taps++;

    if(taps === 3){
        popup.style.display = "flex";
        taps = 0;
    }

    setTimeout(()=>{
        taps = 0;
    },1000);

});

document
.getElementById("loginBtn")
.addEventListener("click", async ()=>{

    const entered =
    document.getElementById("password").value;

    const snap =
    await getDoc(
      doc(db,"settings","admin")
    );

    const realPassword =
    snap.data().password;

    if(entered === realPassword){

        localStorage.setItem(
          "siuh_admin",
          "true"
        );

        location.href =
        "admin.html";

    }else{

        alert("Wrong Password");

    }

});

async function loadPublic(){

const notes =
document.getElementById(
"notes"
);

const photos =
document.getElementById(
"photos"
);

const pdfs =
document.getElementById(
"pdfs"
);

const snap =
await getDocs(
collection(db,"content")
);

snap.forEach(doc=>{

const data =
doc.data();

if(data.hidden) return;

if(data.type==="note"){

notes.innerHTML += `
<div>

<h3>${data.title}</h3>

<p>${data.content}</p>

</div>
`;

}

if(data.type==="image"){

photos.innerHTML += `
<div>

<h3>${data.title}</h3>

<img
src="${data.url}"
width="250">

</div>
`;

}

if(
data.type==="pdf" ||
data.type==="file"
){

pdfs.innerHTML += `
<div>

<h3>${data.title}</h3>

<a href="${data.url}"
target="_blank">

Open

</a>

</div>
`;

}

});

}

loadPublic();