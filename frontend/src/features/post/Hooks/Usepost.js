import { useContext } from "react";
import { getallfeed } from "../service/post.api";
import { PostContext } from "../post.context";
import { like } from "../service/post.api";
import { unlike } from "../service/post.api";
import { newpost } from "../service/post.api";
import { savepost } from "../service/post.api";
import { allsavepost } from "../service/post.api";
import { savedelete } from "../service/post.api";

// FIX 1: Removed 'async' from the hook initialization
export function usePost() {
  const context = useContext(PostContext);

  // FIX 2: Added safety guard clause to catch Provider nesting issues early
  if (!context) {
    throw new Error("usePost must be used within a PostProvider wrapper!");
  }

  const { loading, setLoading, post, setPost } = context;

  // The inner data handler remains async
  async function handlepost() {
    try {
      setLoading(true);
      const res = await getallfeed();
      
      // Make sure this matches your backend response payload structure
      setPost(res.post || res.posts || res); 
    } catch (error) {
      console.error("Error loading post data:", error);
    } finally {
      setLoading(false);
    }
  }
  async function handlelike(id) {
  try {
    setLoading(true);

    const res = await like(id);

    setPost((prev) =>
      prev.map((p) =>
        p._id === id
          ? { ...p, isliked: true }
          : p
      )
    );

    return res;
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
}
async function handleunlike(id) {
  try {
    setLoading(true);

    const res = await unlike(id);

    setPost((prev) =>
      prev.map((p) =>
        p._id === id
          ? { ...p, isliked: false }
          : p
      )
    );

    return res;
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
}
async function handlesubmit(images, caption) {
  try {
    setLoading(true);

    const res = await newpost(images, caption);
    return res; 
  }
  catch(err) {
    console.log(err);
  }
  finally {
    setLoading(false);
  }
}
async function handlesave(id){
try{
  setLoading(true)
  const res = await savepost(id)
  return res 
}
catch(err){
  console.log(err)
}
finally{
  setLoading(false)
}

}
async function handleallsave(){
  try{
  setLoading(true)
  const res = await allsavepost()
  return res.save
}
catch(err){
  console.log(err)
}
finally{
  setLoading(false)
}
}
async function handledelete(id){
  try{
  setLoading(true)
  const res = await savedelete(id)
  return res 
}
catch(err){
  console.log(err)
}
finally{
  setLoading(false)
}
}
  return {
    loading,
    handlepost,
    post ,
    handlelike,
    handleunlike ,
    handlesubmit ,
    handlesave ,
    handleallsave,
    handledelete
  };
}