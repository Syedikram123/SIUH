export async function uploadToCloudinary(file){

const formData =
new FormData();

formData.append(
"file",
file
);

formData.append(
"upload_preset",
"siuh_upload"
);

const response =
await fetch(
"https://api.cloudinary.com/v1_1/dzkeh75jx/auto/upload",
{
method:"POST",
body:formData
}
);

const data =
await response.json();

return data;

}