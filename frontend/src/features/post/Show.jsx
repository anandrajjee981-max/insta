import React, { useEffect } from 'react'
import { usePost } from './Hooks/Usepost' // Double check your folder name casing ('./hooks/usePost')
import Feed from './Feed'
import Navbar from '../components/Navbar'

const Show = () => {
  // Destructuring now works perfectly because usePost returns an object {}
  const { loading, post, handlepost } = usePost()

  useEffect(() => {
    handlepost()
    console.log(post)
  }, [])

  if (loading) {
    return <div className="feed-container">Loading your feed...</div>
  }

  return (
    <div>
      <Navbar/>
      {post && post.length > 0 ? (
        post.map(function (elem) {
          return (
            <Feed 
              key={elem._id || elem.id} 
              img={elem.image} 
              username={elem.user?.username || "anonymous"}  
              caption={elem.caption} 
              profileimage={elem.user?.profileimage} 
              isliked = {elem.isliked}
              issaved = {elem.issaved}
              id = {elem._id}
            />
          )
        })
      ) : (
        <div className="feed-container">No posts to display</div>
      )}
    </div>
  )
}

export default Show