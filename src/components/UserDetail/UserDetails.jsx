import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = () => {
    const userDetailData =useLoaderData();
    const { name, email, phone } = userDetailData;
    return (
        <div className='border-2 m-4 p-4 rounded-lg'>
            <p>This is user details page</p>
            <h2>Name: {name}</h2>
            <h3>Email: {email}</h3>
            <h4>Phone: {phone}</h4>
        </div>
    );
};

export default UserDetails;