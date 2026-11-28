
import { Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import io from 'socket.io-client'

import { type AppDispatch, type RootState } from './store/store'
import { getUser } from './store/userSlice'
import { getMessage, addMessage } from './store/messageSlice'

const socket = io('http://localhost:9000')

const Chat = () => {
    const { id } = useParams()

    const dispatch = useDispatch<AppDispatch>()

    const { user, singleUser } = useSelector(
        (state: RootState) => state.user
    )

    const { chat } = useSelector(
        (state: RootState) => state.message
    )

    const contactId = Number(id)

    const [message, setMessage] = useState('')

    // Register online user
    useEffect(() => {
        if (user?.id) {
            socket.emit('user_connected', user.id)
        }
    }, [user?.id])

    // Load user and previous messages
    useEffect(() => {
        if (id && user?.id) {
            dispatch(getUser(contactId))
            dispatch(getMessage(user.id, contactId))
        }
    }, [dispatch, id, user?.id])

    // Receive messages
    useEffect(() => {

        const receiveMessage = (data: any) => {

            if (
                data.senderId === contactId ||
                data.receiverId === contactId
            ) {
                dispatch(addMessage(data))
            }
        }

        socket.on('receive_msg', receiveMessage)
        socket.on('message_sent', receiveMessage)

        return () => {
            socket.off('receive_msg', receiveMessage)
            socket.off('message_sent', receiveMessage)
        }

    }, [contactId, dispatch])

    // Clear input when changing conversation
    useEffect(() => {
        setMessage('')
    }, [id])

    // Send message
    const sendMessage = () => {

        if (!message.trim() || !user?.id || !id) {
            return
        }

        socket.emit('private_msg', {
            senderId: user.id,
            receiverId: contactId,
            msg: message.trim()
        })

        setMessage('')
    }

    return (
        <section className="flex h-full min-h-0 flex-col bg-slate-50">

            {/* Header */}
            <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                    {singleUser?.name?.slice(0, 1).toUpperCase() || '?'}
                </span>

                <div>
                    <h1 className="text-sm font-semibold text-slate-900">
                        {singleUser?.name || 'Conversation'}
                    </h1>

                    <p className="text-xs text-slate-500">
                        Your messages
                    </p>
                </div>

            </header>

            {/* Messages */}
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 sm:p-6">

                {chat.map((item: any) => (

                    <div
                        key={item.mId}
                        className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                            item.senderId === user?.id
                                ? 'ml-auto rounded-br-sm bg-violet-600 text-white'
                                : 'rounded-bl-sm border border-slate-200 bg-white text-slate-700'
                        }`}
                    >
                        {item.content}
                    </div>

                ))}

            </div>

            {/* Message Input */}
            <form
                className="flex shrink-0 gap-2 border-t border-slate-200 bg-white p-3 sm:p-4"
                onSubmit={(event) => {
                    event.preventDefault()
                    sendMessage()
                }}
            >

                <input
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    aria-label="Write a message"
                    placeholder="Write a message..."
                    className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100"
                />

                <button
                    type="submit"
                    aria-label="Send message"
                    className="flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                    <span className="hidden sm:inline">Send</span>
                    <Send size={17} />
                </button>

            </form>

        </section>
    )
}

export default Chat
