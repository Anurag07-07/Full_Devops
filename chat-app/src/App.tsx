import { useEffect, useState } from "react"

const App = () => {
  const [socket,setSocket] = useState<WebSocket | null>()
  
  useEffect(()=>{
    const s = new WebSocket('ws://localhost:8080')
    s.onopen = ()=>{
      console.log(`Socket Connected`);
      setSocket(s)
    }

    s.onmessage = (message)=>{
      console.log(`Message ${message.data}`);
    }
    return()=> {
      s.close()
    }
  },[])
 
  if (!socket) {
    return <div>
      Socket Load Ho raha hai 
    </div>
  }
  
  return (
    <div>
      Message Dekh le chor sale 
    </div>
  )
}

export default App