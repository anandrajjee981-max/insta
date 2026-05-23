import { createContext, useState } from "react";

export const authcontext = createContext()
export function AuthProvider({children}){
const [user, setuser] = useState("");
const[loading , setloading] = useState(false)

return (
<authcontext.Provider value = {{user , setuser , loading , setloading}}>
{children}
</authcontext.Provider>


);



}








