 import React, { useState } from 'react'
import {addList} from '../features/TODO/Todo'
import { Provider, useDispatch } from 'react-redux'


const InputBox = () => {
    const dispatch = useDispatch()
    const [value, setValue] = useState('')
    const addDataHandler = () => {
        dispatch(addList(value))
        setValue('')
    }
    
    return (
      <Provider>
        <div>
            <input value={value} onChange={(e) => setValue(e.target.value)} />
            <button onClick={addDataHandler}>Add</button>
        </div>
        </Provider>
    )
}

export default InputBox