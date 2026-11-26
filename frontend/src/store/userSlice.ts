import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AppDispatch } from './store'
import axios from 'axios'
import { config } from '../ts/config'

interface userData{
    name : string,
    email : string
    id : number
}

interface loginData{
    name : string,
    email : string
    password : string
}


interface userState{
    users : userData[],
    singleUser : userData | null,
    user : userData,
    token : string
}

const initialState : userState = {
    users : [],
    singleUser : null,
    user : JSON.parse(localStorage.getItem('chatState') || 'null'),
    token : ''
}

const userSlice = createSlice({
    name : "user",
    initialState ,
    reducers : {
        setUsers(state , action :PayloadAction<userData[]>){
            state.users = action.payload
        },
        setSingleUser(state , action :PayloadAction<userData>){
            state.singleUser = action.payload
        },
        setUser(state , action :PayloadAction<userData>){
            state.user = action.payload
        },
        setToken(state , action :PayloadAction<string>){
            state.token = action.payload
        }
    }
})

export const { setToken , setUser , setUsers , setSingleUser } = userSlice.actions
export default userSlice.reducer

export function getAllUser(){
    return async function getAllUser(dispatch:AppDispatch) {
        
        try {
            const response = await axios.get(`${config}/user`)

            dispatch(setUsers(response.data.data));
        } catch (error) {
            console.error(error);
        }
        
    }
}

export function getUser(id : Number){
    return async function getAllUser(dispatch:AppDispatch) {
        
        try {
            const response = await axios.get(`http://localhost:9000/user/${id}`)

            dispatch(setSingleUser(response.data.data));
            console.log(response.data.data);
            
            
        } catch (error) {
            console.error(error);
        }
        
    }
}

export function LoginAction(data : loginData ){
    return async function LoginThunk(dispatch:AppDispatch) {
        try {
            const response = await axios.post(`${config}/user/login` , data , {
                withCredentials : true
            })

            if(response.status === 201){
                dispatch(setToken(response.data.token))
                return true
            }
            console.log(true);
            
            return true
            
        } catch (error) {
            console.error(error);
            return false
        }
    }
}