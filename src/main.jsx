import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/root.jsx';
import Home from './components/Home/Home.jsx';
import Mobiles from './components/mobiles/Mobiles.jsx';
import Laptop from './components/laptops/Laptop.jsx';
import User from './components/Users/User.jsx';
import User5 from './components/Users5/User5.jsx';
import UserDetails from './components/UserDetail/UserDetails.jsx';
import Post from './components/Posts/Post.jsx';
import PostDetails from './components/PostDetails/PostDetails.jsx';

const user5data = fetch('https://jsonplaceholder.typicode.com/users/5')
.then(res => res.json())

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true, Component: Home
      },
      {path:'mobiles', Component: Mobiles},
      {path:'laptops', Component: Laptop},
      {path:'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: User},

      {path:'users5',
        element: <Suspense fallback='<div>Loading...</div>'>
          <User5 user5data={user5data}></User5>
           
           </Suspense>
      },
      {
        path:'users/:UserDetail',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.UserDetail}`),
        Component:UserDetails
        
      },
      {
        path:'posts',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component:Post
      },

      {
        path:'posts/:postId',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component:PostDetails
      
      }
      
    
    ]

  }

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}> </RouterProvider>
  </StrictMode>,
)
