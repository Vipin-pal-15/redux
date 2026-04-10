import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';
const AddFORM = () => {
    const [task,settask]=useState("");
    const dispatch=useDispatch();

    const handlesubmit=(evt)=>{
        evt.preventDefault();
        dispatch(addTodo(task));
        settask("");
    }
  return (
    <>
    <form onSubmit={handlesubmit}>
        <input className='input' type="text" placeholder='Enter Your Task' onChange={(e)=>settask(e.target.value)}/>
        <button className='button'>Add task</button>
    </form>
    </>
  )
}

export default AddFORM