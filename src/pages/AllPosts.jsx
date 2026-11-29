import React, {useState, useEffect} from 'react';
import { Container, PostCard } from '../components/Index';
import appwriteService from "../appwrite/actualconf"

function AllPosts(){
    const [posts, setPosts] = useState([])
    useEffect(()=> {
        appwriteService.getPosts([]).then((posts)=> {
        if(posts){
            setPosts(posts.documents)
        }
    })
    },[])
    
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts? posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} showEdit={true} onDelete={(id) =>
                                        setPosts((prevPosts) =>
                                            prevPosts.filter((post) => post.$id !== id)
                                        )
                                    }/>
                        </div>
                    )): "No post found"}
                </div>
            </Container>
        </div>
    );
}

export default AllPosts;
