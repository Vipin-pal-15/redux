import { useSelector } from 'react-redux'
import AddForm from './AddForm';
import { useDispatch } from 'react-redux';
import { deleteTodo } from '../features/todo/todoSlice';

const Todo = () => {
   const todos= useSelector((state)=>state.todos);

   const dispatch=useDispatch();

   const clickhandler=(id)=>{
    console.log("delete",id);
    dispatch(deleteTodo(id));

   }

  return (
    <>
    <div className='main'>
    <h2 className='heading'>Todos List App</h2>
    <AddForm/>
    <br /><br />
    <div className='showtodo'>
    <ul className='list'>
        {todos.map((todo)=>(
            <li className='li' key={todo.id}>{todo.task}
            <button onClick={()=>clickhandler(todo?.id)}>Delete</button>
            </li>
        ))}
    </ul>
    </div>
    </div>
    </>
  )
}

export default Todo