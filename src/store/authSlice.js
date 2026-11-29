import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: false,
    userData: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
        login(state, action){
            console.log("Payload received:", action.payload);
            state.status = true,
            state.userData = action.payload
        },
        logOut(state, action){
            state.status = false;
            state.userData = null;
        }

    }
})

export default authSlice.reducer;
export const {login, logOut} = authSlice.actions;