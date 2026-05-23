import React from 'react'
import {RouterProvider} from 'react-router'
import Login from './features/auth/pages/login'
import Register from './features/auth/pages/Register'
import {router} from './app.routes'
import { AuthProvider } from './features/auth/auth.context'
import { PostProvider } from './features/post/post.context'
const App = () => {
  return (
<AuthProvider >
<PostProvider>

<RouterProvider router = {router} />
</PostProvider>

</AuthProvider>

  )
}

export default App
