import { createContext, useEffect, useReducer } from "react";

export const TodoContext = createContext();

const initialState = {
    todos: [],
    page:1
};

function todoReducer(state, action) {
    switch (action.type) {
        case "SET_TODOS":
            return { ...state, todos: action.payload };

        case "SET_PAGE":
            return{
                ...state,page:action.payload
            }

        default:
            return state 
    }
}

export const TodoProvider = ({ children }) => {

    const [state, dispatch] = useReducer(todoReducer, initialState);

    return (
        <TodoContext.Provider value={{ state, dispatch }}>
            {children}
        </TodoContext.Provider>
    )
}