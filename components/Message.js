import React, { useState } from 'react';

const Message = () => {
    const [input, setInput] = useState('');
    const [message, setMessage] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() === '') {
            setMessage('Error: Please enter a message.');
        } else {
            setMessage('Success: Message submitted!');
        }
    };
    return (
        <form onSubmit={handleSubmit}>
            <p>Please enter a message:</p>
            <input value = {input} onChange={(e) => setInput(e.target.value)}/>
            <button type="submit">Submit</button>
            <p>{message}</p>
        </form>
    );
};
export default Message;