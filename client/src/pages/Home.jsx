import React, { useState } from 'react'
import Post from '../components/Post'
import { useEffect } from 'react'

const Home = () => {
  const [posts, setPosts] = useState([]);
  useEffect(()=>{
    fetch('http://localhost:4000/post').then(response => {
      response.json().then(posts => {
        setPosts(posts);
      });
    });
  }, [])
  return (
    <>
     {posts.length > 0 && posts.map(post => (
      <Post {...post} />
     ))}
    </>
  )
}

export default Home
