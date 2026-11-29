import React from 'react';
import { useDispatch } from 'react-redux';
import { logOut as Logout } from '../../store/authSlice';
import authService from '../../appwrite/auth';

function LogoutBtn(){
    const dispatch = useDispatch()
    const logoutHandler = ()=>{
        authService.logout().then(()=>{
            dispatch(Logout());
        }). catch (error) ;
            console.log(error);
    }


    return (
        
        
        
        <button
       className="
            px-5 py-2.5
            rounded-xl
            font-medium
            text-white
            bg-linear-to-r
            from-red-500
            to-pink-500
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-lg
            hover:shadow-pink-500/40
            "
        onClick={logoutHandler}
        >Logout</button>
            
        
    );
}

export default LogoutBtn;
