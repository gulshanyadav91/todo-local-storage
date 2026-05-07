import React, { useState } from "react";
import { useTodo } from "../Context";

function TodoForm() {
    
    const [todo,settodo] = useState("");
    const {addTodo , toggleTheme,blackTheme} = useTodo();

    const add = (e)=>{
        e.preventDefault();
        if(!todo) return ;
        addTodo({todo,completed:false})
        settodo("");
    }

    return (

        

        <>

        <button className= {` fixed right-10 top-10 duration-200 rounded-lg shadow-lg  py-3 px-5 font-bold ${blackTheme?" bg-gray-300 text-balck text-black hover:shadow-yellow-700/30":"bg-black text-white hover:shadow-black " }`}
        onClick={toggleTheme}
        >
             {blackTheme?"Light ☀":"Dark 🌙"}
        </button>
        
        <form 
        onSubmit={add}
        className="flex">
            <input
            value={todo}
            onChange={(e)=> settodo(e.target.value)}
                type="text"
                placeholder="Write Todo..."
                className={`bg-white/20 duration-150 w-full border border-black/10 outline-none rounded-l-lg px-3 ${blackTheme?"    py-1.5":"text-black"}`}
            />
            <button type="submit" className="rounded-r-lg px-3 py-1 bg-[#726f40] text-white shrink-0">
                Add
            </button>
        </form>


        </>
    );
}

export default TodoForm;

