import { configureStore } from '@reduxjs/toolkit'
import ToDoReducer from '../features/TODO/Todo'

export default configureStore({
  reducer: {toDo:ToDoReducer}
})