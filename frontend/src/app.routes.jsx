import { createBrowserRouter } from "react-router";
import Login from "./features/auth/Pages/login";
import Register from "./features/auth/pages/Register";
import Feed from "./features/post/Feed";
import Show from "./features/post/Show";
import Createpost from "./features/post/Createpost";
import Savepost from "./features/post/Savepost";


export const router = createBrowserRouter([
{
    path : '/',
    element : <Login/>
} ,
{
    path : '/register',
    element : <Register/>
},
{
    path : "/feed",
    element : <Show/>
},
{
    path : "/post",
    element : <Createpost/>
},
{
    path : "/save" ,
    element : <Savepost/>
}



])