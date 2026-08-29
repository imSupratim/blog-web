import './App.css'
import Header from './components/Header'
import { Route, Routes } from  'react-router-dom'
import Post from './components/Post'
import Home from './pages/Home'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { UserContextProvider } from './UserContext'
import CreatePost from './pages/CreatePost'
import PostPage from './pages/PostPage'
import EditPost from './pages/EditPost'
//import './CSS.css'

function App() {
  

  return (
    <>
    <UserContextProvider>
        <Routes>
         <Route path='/' element={
          <main>
              <Header/>
              <Home/>
          </main>
         }/>


         <Route path='/login' element={
            <main>
              <Header/>
              <LoginPage/>
            </main>
         }/>


         <Route path='/register' element={
             <main>
                <Header/>
                <RegisterPage/>
             </main>
         } />


         <Route path='/create' element={
              <main>
                <Header/>
                <CreatePost/>
              </main>
         } />


         <Route path='/post/:id' element={
            <main>
              <Header/>
              <PostPage/>
            </main>
         }/>


         <Route path='/edit/:id' element={
           <main>
            <Header/>
            <EditPost/>
           </main>
         }/>
      </Routes>

    </UserContextProvider>
      
    </>
  )
}

export default App
