import React, { useState } from 'react';
const Welcome = () => {
    const [userName, setUserName] = useState('');
    const [userLastName, setUserLastName] = useState('');
    const [userFullName, setUserFullName] = useState('');

    
    return (
        <div>
            <p style={{ fontSize: '20px' }}>Welcome to My React Website I hope you Enjoy!</p>
            <input type="text" value = {userName} onChange={(e) => setUserName(e.target.value)} placeholder="First Name"/>
            <input type="text" value = {userLastName} onChange={(e) => setUserLastName(e.target.value)} placeholder="Last Name"/>
            <button onClick={() => setUserFullName(`${userName} ${userLastName}`)}>Enter</button>
            <p style={{ fontSize: '20px' }}> {userFullName}</p>
            
        </div>
    );

    
};


export default Welcome;