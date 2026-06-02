let editId = null;
import { uploadToCloudinary } from "./upload.js";

import {
db,
collection,
addDoc,
getDocs,
updateDoc,
deleteDoc,
doc
}
from "./firebase.js";

const saveBtn =
document.getElementById("saveNote");

const list =
document.getElementById("contentList");

async function loadContent(){

list.innerHTML="";

let totalSize = 0;

const snap =
await getDocs(
collection(db,"content")
);

snap.forEach(item=>{

const data = item.data();

totalSize += data.size || 0;

const div =
document.createElement("div");

div.innerHTML = `

<hr>

<h3>${data.title}</h3>

<p>Type: ${data.type}</p>

<p>
Status:
${data.hidden ? "Hidden" : "Public"}
</p>

<button
onclick="toggleHidden('${item.id}',${data.hidden})">
${data.hidden ? "Unhide" : "Hide"}
</button>


<button
onclick="editItem('${item.id}')">
Edit
</button>

<button
onclick="deleteItem('${item.id}')">
Delete
</button>

`;

list.appendChild(div);

});

document.getElementById(
"storageUsed"
).innerText =
(
totalSize /
1024 /
1024
).toFixed(2)
+ " MB";

}

window.toggleHidden =
async(id,current)=>{

await updateDoc(
doc(db,"content",id),
{
hidden:!current
}
);

loadContent();

};

window.editItem =
async(id)=>{

const snap =
await getDocs(
collection(db,"content")
);

snap.forEach(item=>{

if(item.id===id){

const data =
item.data();

document.getElementById(
"title"
).value =
data.title;

document.getElementById(
"type"
).value =
data.type;

document.getElementById(
"noteText"
).value =
data.content || "";

document.getElementById(
"hidden"
).checked =
data.hidden;

}

});

};

window.deleteItem =
async(id)=>{

await deleteDoc(
doc(db,"content",id)
);

loadContent();

};

saveBtn.addEventListener(
"click",
async()=>{

const title =
document.getElementById("title").value;

const type =
document.getElementById("type").value;

const note =
document.getElementById("noteText").value;

const hidden =
document.getElementById("hidden").checked;

let url = "";
let public_id = "";
let size = 0;

const file =
document.getElementById("fileInput").files[0];

if(file){

const uploaded =
await uploadToCloudinary(file);

url =
uploaded.secure_url;

public_id =
uploaded.public_id;

size =
uploaded.bytes;

}

await addDoc(
collection(db,"content"),
{
title,
type,
content:note,
hidden,
url,
public_id,
size
}
);

alert("Saved");

loadContent();

});

loadContent();