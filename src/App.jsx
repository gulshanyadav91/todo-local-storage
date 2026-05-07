import { useEffect, useState } from 'react'
import {TodoProvider} from "./Context"
import TodoForm from './Components/TodoForm';
import './App.css'
import TodoItem from './Components/TodoItem';

function App() {
  const [todos,setTodos] = useState([]);

  const addTodo = (todo)=>{
      setTodos((oldValue)=> [{id:Date.now(),...todo},...oldValue]);
  }

  const updateTodo = (id,todo)=>{
    setTodos((prev)=> prev.map((prevTodo)=>(prevTodo.id === id?todo:prevTodo)))
  }

  const deleteTodo = (id)=>{
    setTodos((prev)=> prev.filter((todo)=> todo.id !== id))
  }

  const toggleComplete = (id)=>{
    setTodos((prev)=> prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo,completed: !prevTodo.completed}:prevTodo))
  }


  //local Storage 

  useEffect(()=>{
    const todos = JSON.parse(localStorage.getItem("todos"))

    if(todos && todos.length >0){
      setTodos(todos);
    }
  },[])

  useEffect(()=>{
  localStorage.setItem("todos",JSON.stringify(todos))

  },[todos])





  const [blackTheme,setBlackTheme] = useState(true);
  const toggleTheme = ()=>{
    console.log("Clicked toggleTheme")
    setBlackTheme(!blackTheme);
  }
// bg-[#172842] 

  //  shadow-[0_0_25px_rgba(59,130,246,0.7)]

  return (
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleComplete,toggleTheme,blackTheme}}>
      <div className={` ${blackTheme?" bg-black text-white" : "bg-white text-black" }  min-h-screen py-8`}>
                <div className={` w-full max-w-2xl mx-auto shadow-lg shadow-blue-500/50 rounded-lg px-4 py-3 ${blackTheme?"text-white":"text-black"} `}>
                    <h1 className="text-3xl  duration-200 hover:shadow-green-400/30 pb-5 rounded-xl text-center mb-6 mt-4 shadow-lg shadow-red-500/50 ">Manage Your Todos</h1>
                    <div className="mb-4">
                        {/* Todo form goes here */} 
                        <TodoForm/>
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {/*Loop and Add TodoItem here */}
                      {todos.map((todo)=> (
                        <div key={todo.id } 
                        className='w-full'>

                        <TodoItem todo = {todo}/>
                        </div>
                      ))}


                    </div>
                </div>
            </div>

            </TodoProvider>
  )
}

export default App
