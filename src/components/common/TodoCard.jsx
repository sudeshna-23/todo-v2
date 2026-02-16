import Button from "../UiComponents/button/button";
import ViewDetail from "./ViewDetail"
import { useState } from "react";
import { Link } from "react-router-dom";

const TodoCard = ({ todo, onDelete }) => {
    const [isView, setIsView] = useState(false)
    return (
        <li key={todo.id} className="todo-container">
            <div className="task-container">
                <div className="todo-content">
                    <h4>{todo.title}</h4>
                    {isView && <ViewDetail todo={todo} />}
                </div>

                <div className={todo.completed ? "green-border" : "red-border"}>
                    {todo.completed ? "Completed" : "Pending"}
                </div>
            </div>
            <div className="button-container">
                <Button label="view" onClick={() => { setIsView(prev => !prev) }} />
                <Button label="Delete" variant="danger" onClick={() => onDelete(todo.id)} />
                <Link to={`/edit/${todo.id}`}>
                    <Button label="Edit" variant="secondary"/>
                </Link>
            </div>
        </li>
    )
}

export default TodoCard;