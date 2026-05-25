import axios from 'axios'
const api = axios.create({
    baseURL : "http://localhost:3000",
    withCredentials : true 
})
export async function getallfeed(){
const res = await  api.get("/api/post/allfeed")
return res.data


}
export async function like(id) {
    const res = await api.post(`/api/post/likes/${id}`);
    return res.data;
}

export async function unlike(id) {
    const res = await api.delete(`/api/post/unlike/${id}`);
    return res.data;
}
export async function newpost(imagesStateArray, caption) {
  const formData = new FormData();
  
  // 1. Append the caption
  formData.append("caption", caption);

  // 2. Loop and attach the files. 
  // IMPORTANT: Try using "images" (plural) if your backend uses upload.array('images')
  imagesStateArray.forEach((imgObj) => {
    if (imgObj && imgObj.file) {
      formData.append("image", imgObj.file); 
    }
  });

  // 3. Fire the request with clear headers configuration
  const res = await api.post("/api/post/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
}
export async function savepost(id){
const res = await api.post(`/api/post/save/${id}`)
return res.data

}

export async function allsavepost(){
  const res = await api.get("/api/post/mysave")
  return res.data

}
export async function savedelete(id){
  const res = await api.delete(`/api/post/save-trash/${id}`)
  return res.data
}

