import React from 'react'
import ReactDOM from 'react-dom/client'

function App(){
  const [data,setData]=React.useState(null)
  const load = async()=> {
    const r= await fetch("http://localhost:3000/api/test");
    setData(await r.json());
  }
  return <div>
    <h1>Frontend funcionando</h1>
    <button onClick={load}>Probar backend</button>
    <pre>{JSON.stringify(data,null,2)}</pre>
  </div>
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>)
