import React from 'react';
import { useLoaderData } from 'react-router';
import Spost from '../Spost/Spost';

const Post = () => {
    const postData =useLoaderData();
    return (
        <div>
            <h2 className='m-5 text-xl font-bold'>This is the Post component</h2>
            {postData.map(post => <Spost key={post.id} post={post}></Spost>)}
        </div>
    );
};

export default Post;