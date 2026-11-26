import { Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import io from 'socket.io-client'
import {type AppDispatch, type RootState } from './store/store'
import { getUser } from './store/userSlice'

const socket = io('http://localhost:9000')
const Chat = () => {

    const {id} = useParams()

    console.log(id);
    

    const myMsg = 'bg-blue-600 text-white w-fit px-2 py-1 rounded-lg rounded-br-none ml-auto'
    const otherMsg = 'bg-gray-300 text-black w-fit px-2 py-1 rounded-lg rounded-bl-none'

    const [chat, setChat] = useState('')

    const handleChat = (e: React.ChangeEvent<HTMLInputElement>) => {
        setChat(e.target.value)
    }

    const emitChat = () => {
        socket.emit('chat', chat)
        setChat('')
    }

    const dispatch = useDispatch<AppDispatch>()
    const {singleUser} = useSelector((state:RootState) => state.user)
    
    useEffect(() => {
    if(id){
         dispatch(getUser(Number(id)))
    }
    }, [id])

    console.log(singleUser);
    

    return (
        <div className='h-full'>

            <div className='h-[10vh] w-full'>
                {singleUser?.name || "hello"}
            </div>

            <div className=' bg-white h-[80vh] px-5 py-5 flex flex-col justify-start'>

                <div className='h-[70vh]'>
                    <div className={myMsg}>Hello</div>
                    <div className={otherMsg}>Hello</div>
                </div>

                <div className='flex w-full h-[10vh] gap-1 justify-center items-center'>
                    <input
                    onKeyDown={(e) => e.key === 'Enter' && emitChat()}
                    onChange={handleChat} value={chat}
                    className='px-2 py-1 h-full shadow-md border w-[40vw] outline-none border-gray-100 rounded-md'
                />
                <button className='bg-blue-500 h-full flex justify-center items-center w-[5vw] shadow text-white px-2 py-1 rounded-md'>send<Send /> </button>
                </div>

            </div>

        </div>
            )
}

            export default Chat