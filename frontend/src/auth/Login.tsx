import { useDispatch } from 'react-redux'
import Auth from './Auth'
import { type AppDispatch } from '../store/store'
import { LoginAction } from '../store/userSlice'
import Popup from '../popOver/Popup'
import { useState } from 'react'

interface loginData{
  name : string
  email : string,
  password : string
}

const Login = () => {
  const loginSuccess = 'Login Successful'
  const loginUnSuccess = 'Login unsuccessful'

  const [popup , showPopup] = useState({
    show : false,
    message : ''
  })
  const dispatch = useDispatch<AppDispatch>()

  const handleLogin = async(data : loginData ) => {
    const success = await dispatch(LoginAction(data))
    if(success){
      
    }else{
      showPopup({
        show : true,
        message : loginUnSuccess
      })
    }

    setTimeout(() => {
      showPopup({
        show : false,
        message : ''
      })
    } , 3000)
  }

  return (
    
    <div>
      <Auth name='Login' onEvent={handleLogin} />

      {
        popup.show && (<Popup message={popup.message} />)
      }
    </div>
  )
}

export default Login