import React from 'react';
import { useLoaderData } from 'react-router';
import Suser from '../susers/Suser';

const User = () => {
    const userData = useLoaderData();
    console.log(userData);
    return (
        <div>
            <h1 className='text-xl font-bold'>Here the total information of a user </h1>
            {userData.map(sinuser => <Suser key={sinuser.id} sinuser={sinuser}></Suser> )}
        </div>
    );
};

export default User;