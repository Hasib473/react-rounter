import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetails = () => {
    const PostDetailsData = useLoaderData();
    const { title, body } = PostDetailsData;
    return (
        <div className='m-4 p-4 border-2 rounded-lg'>
            <h2 className='text-xl font-bold text-blue-400'>Title: {title}</h2>
            <p>Body: {body}</p>
        </div>
    );
};

export default PostDetails;