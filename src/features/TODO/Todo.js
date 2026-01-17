import { createSlice } from '@reduxjs/toolkit'

export const toDoSlice = createSlice({
  name: 'toDo',
  initialState: {
    value: 0
  },
  reducers: {
    addList:(state,action)=>{
        state.list = [...state.list,action.payload]
    }
  }
})

// Action creators are generated for each case reducer function
export const { addList } = toDoSlice.actions

export default toDoSlice.reducer