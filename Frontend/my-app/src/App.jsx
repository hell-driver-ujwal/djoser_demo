import { useState } from 'react'
import './App.css'
import { AuthProvider } from './AuthContext'
import { Login } from './components/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AuthProvider>
        
        <Login/>
      </AuthProvider>
    </>
  )
}

export default App
