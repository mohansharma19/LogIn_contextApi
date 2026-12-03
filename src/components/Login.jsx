
import React, { useState, useContext } from 'react';
import UserContext from '../context/UserContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const { setUser } = useContext(UserContext);

    const handleSubmit = () => {

        if (!username.trim() || !password.trim()) {
            alert('Please enter username and password');
            return;
        }

        setUser({
            username: username,
            password: password
        });

        setUsername('');
        setPassword('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl space-y-6">

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-indigo-600">
                        Login
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Welcome back!
                    </p>
                </div>

                <div className="space-y-2">
                    <label className="block text-gray-700 font-medium">
                        Username
                    </label>

                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div className="space-y-2">
                    <label className="block text-gray-700 font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
                >
                    Submit
                </button>

            </div>
        </div>
    );
};

export default Login;
