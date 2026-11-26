import React, { useState } from 'react'
import Auth from './Auth'
import Popup from '../popOver/Popup'
import { useNavigate } from 'react-router-dom'

interface signupData{
  name : string
  email : string,
  password : string
}


const SignUp = () => {
    const navigate = useNavigate()
    const [popup , showPopup] = useState({
        show : true,
        message : ''
    })
    const handleSignup = async(data : signupData) => {
        const success = true
        if(success){
           navigate('/login')
        }else{
            showPopup({
                show : false,
                message : "singup Failed"
            })
        }

        setTimeout(() => {
            showPopup({
                show : true,
                message : ''
            })
        }, 3000)
    }
  return (
    <div>
        <Auth name="Sign up" onEvent={handleSignup} />

        {
            !popup.show && (<Popup message={popup.message} />)
        }
    </div>
  )
}

export default SignUp