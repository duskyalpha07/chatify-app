import React, { useState } from 'react'; // Agregamos { useState }
import { socket } from '../../socket';

const MyForm = () => {
    const [message, setMessage] = useState('');
    
    const handleChange = (e) => {
        setMessage(e.target.value);
    };

    const handleClick = (e) => {
        e.preventDefault();
        socket.emit('chat message', message);
    };

    return (
        <div>
            <input
                type='text'
                name='message'
                value={message}
                onChange={handleChange} // Corregido: antes tenías 'handleOnChange'
            />
            <button onClick={handleClick}>
                Send
            </button>
        </div>
    );
}

export default MyForm;