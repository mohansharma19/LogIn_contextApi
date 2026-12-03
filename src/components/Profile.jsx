import React, { useContext } from 'react';
import UserContext from '../context/UserContext';

const Profile = () => {
    const { user } = useContext(UserContext);

    console.log("Profile User:", user);

    if (!user) {
        return <h1>Please Login</h1>;
    }

    return (
        <h1 className="text-3xl font-bold text-green-600 text-center mt-5">
            Hello, {user.username} 👋
        </h1>
    );
};

export default Profile;