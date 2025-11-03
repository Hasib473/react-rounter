import React, { use } from 'react';

const User5 = ({user5data}) => {

    const data = use(user5data);
    console.log(data);
    return (
        <div>
            <h2>This is User5 page</h2>
        </div>
    );
};

export default User5;