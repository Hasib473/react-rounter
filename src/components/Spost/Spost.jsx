import React from 'react';
import { Link } from 'react-router';

const Spost = ({ post }) => {
    const { id, title, body } = post;
    return (
        <div>
           
           <div className='m-5 p-1 border-2 rounded-2xl'>
                <h2>Post ID: {id}</h2>
                <h3>Title: {title}</h3>
                <p>Body: {body}</p>
                <Link to={`/posts/${id}`}>Show Details</Link>
           </div>
        </div>
    );
};

export default Spost;