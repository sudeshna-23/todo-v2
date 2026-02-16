import { useContext } from "react";
import TodoCard from "./TodoCard";
import { TodoContext } from "../../context/TodoContext";

const TodoContainer = ({ todoList }) => {

    const {state, dispatch} = useContext(TodoContext);
    const {todos} = state;

    const handleDelete = (id) => {
        const confirmed = window.confirm("Do you want to delete this task?");
        if (confirmed) {
            const afterDeleteTodo = todos.filter(todo => todo.id !== id)
            dispatch({
                type:"SET_TODOS",
                payload:afterDeleteTodo
            });
        }
    };

    return (
        <>
            {todoList.map(todo => (
                <TodoCard key={todo.id}
                    todo={todo}
                    onDelete={handleDelete}
                    />
            ))}
        </>
    )
}

export default TodoContainer;