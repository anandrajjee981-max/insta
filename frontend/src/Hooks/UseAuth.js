import { login , register } from "../services/auth.api";
import { useContext } from "react";
import { authcontext } from "../features/auth/auth.context";
export default function UseAuth(){
    const context = useContext(authcontext)
const { user, setuser, loading, setloading } = context;

const handlelogin = async(username , password)=>{
setloading(true)
const res = await login(username , password)
setuser(res.user)
setloading(false)

}
const handleregister = async(username ,email, password)=>{
setloading(true)
const res = await register(username , email ,password)
setuser(res.user)
setloading(false)

}

return {
        user,
        loading,
        handlelogin,
        handleregister
    };


}