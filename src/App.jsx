import { useEffect } from 'react'
import './App.css'
import ManageConnection from './components/ManageConnection'
import Channels from './components/Channels'
import Users from './components/Users'
import { socket } from '../socket'
import Chats from './components/Chats'
import MyForm from './components/MyForm'

function App() {
  useEffect(() => {
    const onConnect = () => {
      console.log("Conectado")
    }
    const onDisconnect = () => {
      console.log("Desconectado")
    }
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)

  }, [])
 
  return (
    <>
    <div style={{display:'grid', height:'90vh', width:'100vh',
    gridTemplateColumns:'25% 25% 50%', alignContent:'start',
    columnGap:'20px', gap:'10px',
    border:'5px', borderColor:'#3470df',borderStyle:'solid'}}>
      <div style={{gridColumn:'1'}}>
        <Users/>
      </div>

      <div style={{gridColumn:'2'}}>
        <Channels/>
      </div>

      <div style={{gridColumn:'3'}}>
        <h1>Chatify</h1>

      </div>
      <div style={{gridColumn:'3'}}>
       <ManageConnection/>
       <MyForm/>
      </div>

      <div style={{gridColumn:'3'}}>
        <Chats/>
      </div>
    </div>
    
    </>
  )
}

export default App
