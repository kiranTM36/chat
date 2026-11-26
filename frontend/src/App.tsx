import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Chat from './Chat'
import Layout from './Layout'
import Login from './auth/Login'
import SignUp from './auth/SignUp'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Layout />} >
          <Route index element={<Home />} />
          <Route path='/chat/:id' element={<Chat />}/>
        </Route>

        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App