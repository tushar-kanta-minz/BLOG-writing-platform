import { useEffect, useState } from 'react'

import './App.css'
import { useDispatch } from 'react-redux'
import authService from './appwrite/auth'
import { logOut } from './store/authSlice'
import { Footer, Header } from './components/Index'
import { Outlet } from 'react-router-dom'
import { login } from './store/authSlice'


function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(()=>{1
    authService.getCurrentUserStatus()
    .then((userData)=> {
      if(userData){
        dispatch(login(userData))
      } else {
        dispatch(logOut())

      }
    
    }).
    catch((error)=>{
      console.error(error);
    }
      
    ).finally(()=>
       setLoading(false)
    )
        

  },[])

  return !loading? (<div className="min-h-screen flex flex-col bg-gray-900">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  ) : null;

}

export default App
