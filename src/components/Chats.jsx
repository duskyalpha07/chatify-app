import React, { useEffect, useState } from 'react';
import { socket } from '../../socket';

const Chats = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    // Definimos la función por fuera para poder referenciarla correctamente
    const onChatMessage = (msg, serverOffset) => {
      console.log('mensaje desde server: ', msg);
      
      // Actualizamos el offset para la reconexión
      socket.auth.serverOffset = serverOffset;
      
      // Actualizamos el estado de forma segura
      setMessages((prev) => [...prev, msg]);
    };

    // Escuchamos el evento
    socket.on('chat message', onChatMessage);

    // LIMPIEZA: Es fundamental para no duplicar mensajes
    return () => {
      socket.off('chat message', onChatMessage);
    };
  }, []); // Se ejecuta solo una vez al montar

  return (
    <>
      <h1>Chat</h1>
      {messages.map((m, index) => (
        /* Usamos el index o un ID único si el mensaje lo tiene */
        <div style={{borderStyle:'solid',border:'2px'}}>
          <p  key={index}>{m}</p>
        </div>
      ))}
    </>
  );
};

export default Chats;