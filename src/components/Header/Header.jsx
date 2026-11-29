import React from 'react';
import { Container, Logo, LogoutBtn } from '../Index';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import authService from '../../appwrite/auth';

function Header(){
    const authStatus = useSelector((state)=> state.auth.status)
    const navigate = useNavigate()
const navItems = [
    {
        name:'Home',
        slug: "/",
        active: true
    },
    {
        name: "Login",
        slug: "/login",
        active: !authStatus,
    },
    {
        name: "Signup",
        slug: "/signup",
        active: !authStatus,
    },
    {
        name: "All Posts",
        slug: "/all-posts",
        active: authStatus,
    },
    {
        name: "Add Post",
        slug: "/add-post",
        active: authStatus,
    },
    // {
    //     name: "Edit Post",
    //     slug : "/edit-post",
    //     active: authStatus,
    // }
]
    return (
         <header className="
            sticky top-0 z-50
            bg-black/30
            backdrop-blur-xl
            border-b border-white/10
            shadow-lg shadow-black/30
            ">
                <Container>
                <nav className="flex items-center justify-between h-16">

                    {/* Logo Section */}
                    <Link
                        to="/"
                        className="flex items-center gap-3 group"
                    >
                        <div
                            
                        >
                            <Logo width="22px" />
                        </div>

                        <h1 className="text-2xl font-bold text-white tracking-wide">
                            QuillVerse
                        </h1>
                    </Link>

                    {/* Navigation */}
                    <ul className="flex items-center gap-3">
                        {navItems.map(
                            (item) =>
                                item.active && (
                                    <li key={item.name}>
                                        <button
                                            onClick={() => navigate(item.slug)}
                                            className="
                                                relative
                                                px-5 py-2
                                                text-slate-300
                                                font-medium
                                                rounded-xl
                                                overflow-hidden
                                                transition-all
                                                duration-300
                                                hover:text-white
                                                hover:bg-white/5
                                                hover:backdrop-blur-xl
                                                hover:shadow-lg
                                                hover:shadow-cyan-500/20
                                                before:absolute
                                                before:inset-0
                                                before:bg-linear-to-r
                                                before:from-cyan-500/0
                                                before:via-cyan-500/10
                                                before:to-violet-500/0
                                                before:opacity-0
                                                hover:before:opacity-100
                                                before:transition-all
                                                before:duration-500
                                                "
                                        >
                                            {item.name}
                                        </button>
                                    </li>
                                )
                        )}

                        {authStatus && (
                            <li>
                                <LogoutBtn />
                            </li>
                        )}
                    </ul>

                </nav>
            </Container>
</header>
        

    );
}

export default Header;
