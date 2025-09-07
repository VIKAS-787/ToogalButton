import { useContext, createContext } from "react";

export const TodoContext = createContext({
    todos:[
    {
        id:1,
        todo: "todo title",
        completed: false,
    }
    ],
    addTodo:(todo) => {},
    updateTodo: (id, todo) =>{},
    removeTodo: (id) =>{},
    toggleCompelete: (id)=>{}
})


export const UseTodo = ()=>{
    return useContext(TodoContext);
}
export const TodoProvider = TodoContext.Provider