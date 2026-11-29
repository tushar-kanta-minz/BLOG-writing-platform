import React, {useEffect,useState} from 'react';
import { Container , PostCard, PostForm} from '../components/Index';
import appwriteService from "../appwrite/actualconf";
import { useNavigate, useParams } from 'react-router-dom';

function EditPost(){
    const [post, setPost] = useState(null)
    const {id}= useParams()//we have now Id in place of slug
    const navigate = useNavigate()

   
    useEffect(()=> {
        appwriteService.getPost(id).then((post)=> {
        if(post){
            setPost(post)
        }
    })
    },[id])
    
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {post? (
                        <PostForm post={post}/>
                    ) : (
                        <h1>Loading....</h1>
                    )}
                </div>
            </Container>
        </div>
    )
}

export default EditPost;
