import React from 'react';
import { socket } from '../../socket';

export default function ManageConnection() {
    
    const handleConnection = (action) => {
        if (action === 'on') {
            console.log('Attempting to connect...');
            socket.connect(); // This actually triggers the connection
        } else {
            console.log('Attempting to disconnect...');
            socket.disconnect(); // This closes the connection
        }
    };

    // We set up the listeners ONCE when the component loads
    // so we don't get "socket is not defined" errors.
    React.useEffect(() => {
        function onConnect() {
            console.log('Status: Conectado al servidor');
        }

        function onDisconnect() {
            console.log('Status: Desconectado');
        }

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
        };
    }, []);

    return (
        <div>
            <button onClick={() => handleConnection('on')}>Connect</button>
            <button onClick={() => handleConnection('off')}>Disconnect</button>
        </div>
    );
}