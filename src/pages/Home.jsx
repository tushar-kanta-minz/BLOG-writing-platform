import React, {useEffect, useState,} from "react";
import appwriteService from "../appwrite/actualconf";
import { Container, PostCard } from "../components/Index";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Home(){
    // console.log("Home rendered")
    const [posts, setPosts] = useState([])
    const navigate = useNavigate()
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(()=> {
        appwriteService.getPosts().then((posts) => {
            if(posts){
                setPosts(posts.documents)
            }
        })
    }, [])

    if (posts.length === 0 && (!authStatus)) {
            return (
                <div className="min-h-[85vh] flex items-center justify-center bg-linear-to-br from-black via-slate-950 to-zinc-900">
                    <Container>
                        <div
                            className="
                            max-w-3xl mx-auto
                            text-center
                            bg-white/5
                            backdrop-blur-2xl
                            border border-white/10
                            rounded-3xl
                            p-12
                            shadow-2xl
                            "
                        >
                            <div className="text-7xl mb-6 animate-pulse">
                                📚
                            </div>

                            <h1
                                className="
                                text-5xl
                                font-extrabold
                                text-white
                                mb-4
                                tracking-tight
                                "
                            >
                                Welcome to
                                <span className="text-red-400">
                                    {" "}MakeYourBlog
                                </span>
                            </h1>

                            <p
                                className="
                                text-slate-400
                                text-lg
                                max-w-xl
                                mx-auto
                                leading-relaxed
                                mb-10
                                "
                            >
                                Discover amazing stories, share your thoughts,
                                and connect with a community of creators.
                                Login to explore articles and publish your own ideas.
                            </p>

                            <button
                                onClick={() => navigate("/login")}
                                className="
                                px-8 py-3
                                bg-cyan-500
                                text-white
                                font-semibold
                                rounded-xl
                                shadow-lg
                                shadow-cyan-500/20
                                transition-all
                                duration-300
                                hover:bg-cyan-400
                                hover:scale-105
                                hover:shadow-cyan-400/40
                                "
                            >
                                Login to Read Posts →
                            </button>
                        </div>
                    </Container>
                </div>
            );
        }

        return (
            <div className="min-h-screen bg-linear-to-br from-slate-950 via-gray-900 to-black py-10">

                <Container>

                    {/* Hero Section */}
                    <div className="mb-12 text-center">

                        <h1 className="text-5xl font-bold text-white">
                            Welcome Back 👋
                        </h1>

                        <p style={{ fontFamily: '"Freckle Face", cursive' }} className="text-slate-400 mt-4 text-lg">
                            Explore the latest stories from our community.
                        </p>

                        <button
                            onClick={() => navigate("/add-post")}
                            className="mt-8 px-8 py-3 bg-cyan-500 rounded-xl text-white hover:bg-cyan-400 transition"
                        >
                            + Create New Post
                        </button>

                    </div>

                    {/* Posts Heading */}

                    <div className="flex justify-between items-center mb-8">

                        <h2 className="text-3xl font-bold text-white">
                            Latest Posts
                        </h2>

                        <span className="text-slate-400">
                            {posts.length} Posts
                        </span>

                    </div>

                    {/* Grid */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {posts.map((post) => (
                            <PostCard
                                key={post.$id}
                                {...post}
                                showEdit={false}
                            />
                        ))}

                    </div>

                </Container>

            </div>
        )
}

export default Home;