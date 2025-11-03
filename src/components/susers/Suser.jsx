import React from 'react';
import { Link } from 'react-router';

const Suser = ({sinuser}) => {
    const {id, name, email} = sinuser;
    return (
        <div className='border-2 m-4 p-4 rounded-lg'>
            <h2>User ID: {id}</h2>
            <h3>Name: {name}</h3>
            <p>Email: {email}</p>
            <Link to={`/users/${id}`}>Show detail</Link>
        </div>
    );
};

export default Suser;