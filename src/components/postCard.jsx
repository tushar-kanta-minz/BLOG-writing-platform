import React from 'react';
import appwriteService from "../appwrite/actualconf"
import { Link,useNavigate } from 'react-router-dom';

function PostCard({$id, title, featuredImage,showEdit,onDelete}){
    const navigate = useNavigate();

    const deletePost = async () => {
        const confirmDelete = window.confirm(
            "Are you sure! You want to delete this Post."
        );

        if(!confirmDelete) return;
        const status = await appwriteService.deletePost($id);

        if(status){
            await appwriteService.deleteFile(featuredImage);
            onDelete?.($id);

            navigate("/all-posts");
        }
    }
    return (
        <div className='w-full rounded-xl p-4 bg-slate-800'> 
            <div className="w-full h-56 overflow-hidden rounded-xl">
                <img
                    src={appwriteService.getFileView(featuredImage)}
                    alt={title}
                    className="w-full h-full object-cover"
                    
                />
            </div>
            <h2
            className='text-xl font-bold text-white'>
                {title}
            </h2>
            {showEdit && 
                        <div className="flex gap-3 mt-4">
                            <Link to={`/edit-post/${$id}`}>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded">
                                    Edit
                                </button>
                            </Link>

                            <button
                                onClick={deletePost}
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Delete
                            </button>
                        </div>
                        
            }
        </div>
    );
}

export default PostCard;
