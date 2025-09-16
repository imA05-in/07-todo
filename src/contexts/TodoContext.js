import { createContext,useContext } from "react";

export const TodoContext = createContext({ // context creation

    todos:[
        {
            id: 1,
            todo: "todo msg",
            completed: false,
        },
    ],     
    addTodo: (todo) =>{},
    updateTodo: (id, todo) => {},
    deleteTodo: (id) => {},
    toggleComplete: (id) => {}

})

export const TodoProvider = TodoContext.Provider // need this to wrap

export const useTodo = () =>{
    return useContext(TodoContext) // need this to acess the value passed in provider
}

