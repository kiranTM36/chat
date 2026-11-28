import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch } from "./store";
import axios from "axios";
import { config } from "../ts/config";

interface messageData{
    senderId : number,
    receiverId : number,
    mId : number,
    content : string
}

interface messageState {
    chat : messageData[]
}

const initialState : messageState= {
    chat : []
}

const messageSlice = createSlice({
    name : "message",
    initialState,
    reducers : {
        addMessage (state , action : PayloadAction <messageData>){
            state.chat.push(action.payload)
        },
        setChat(state , action : PayloadAction <messageData[]>){
            state.chat = action.payload
        }
    }
})

export const { setChat , addMessage} = messageSlice.actions
export default messageSlice.reducer 

export function getMessage(userId: number, contactId: number){
    return async function getMessageThunk(dispatch:AppDispatch) {
        try {
            const response = await axios.get(`${config}/message/${userId}/${contactId}` , {
                withCredentials : true
            })

            if(response.status === 200){
                dispatch(setChat(response.data.data))
                return true
            }
        } catch (error) {
            console.error(error);
            return false
        }
    }
}

interface sendChat{
    message : string
    senderId : number
    receiverId : number

}
export function sendMessage( data : sendChat){
    return async function sendMessageThunk(dispatch:AppDispatch) {
        try {
            const response = await axios.post(`${config}/message` , data ,  {
                withCredentials : true
            })

            if(response.status === 201){
                dispatch(setChat(response.data.data))
                return true
            }
        } catch (error) {
            console.error();
            return false
        }
    }
}
