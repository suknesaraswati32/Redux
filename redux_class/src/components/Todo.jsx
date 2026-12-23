import {useSelector} from "react-redux"
import AddForm from "./AddForm"
import { useDispatch } from "react-redux";
import { deleteTodo,markasDone } from "../features/todo/todoSlice";
export default function Todo(){
  const todos=useSelector((state)=>state.todos)
  const dispatch=useDispatch()
  const HandleDelete=(id)=>{
   dispatch(deleteTodo(id))
  }

const markasDone=(id)=>{
  dispatch(markasDone(id))
}
  return (
    <>
    <AddForm />
    <h3>Todos</h3>
    <ul>
      {todos.map((todo)=>(
        <li key={todo.id}>{todo.task}
         <button onClick={()=>HandleDelete(todo.id)}>Delete</button>
         <button onClick={()=>markasDone(todo.id)}>Mark as Done</button>
        </li>
      ))}
    </ul>
    </>
  )
}