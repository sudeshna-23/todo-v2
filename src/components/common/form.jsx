import Button from "../UiComponents/button/button";
import { useState, useEffect, useReducer, useContext } from "react";
import InputElement from "../UiComponents/Input";
import Select from "../UiComponents/Select";
import TextArea from "../UiComponents/TextArea";
import { TodoContext } from "../../context/TodoContext";
import { useNavigate, useParams } from "react-router-dom";


const Form = () => {
    const initialState = {
        title: "",
        description: "",
        date: "",
        priority: "medium",
        completed: false
    };
    const { state, dispatch } = useContext(TodoContext);
    const { todos } = state;
    
    const [formData, setFormData] = useState(initialState);
    const [error, setError] = useState({ titleError: "", descriptionError: "", dateError: "" })
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            const existingTodo = todos.find(
                todo => todo.id === Number(id)
            );

            if (existingTodo) {
                setFormData(existingTodo);
            }
        } else {
            setFormData(initialState);
        }
    }, [id, todos]);

    const handleAddTodo = () => {
        dispatch({
            type: "SET_TODOS",
            payload: [{ id: Date.now(), ...formData }, ...todos]
        });
        dispatch({
            type: "SET_PAGE",
            payload: 1
        })
    }

    const handleEditTodo = () => {
        const editedTodo = todos.map(todo => todo.id === Number(id) ? { ...todo, ...formData } : todo)
        dispatch({
            type: "SET_TODOS",
            payload: editedTodo
        });
        // dispatch({
        //     type: "SET_EDIT_TODO",
        //     payload: null
        // })
    }

    const handleValidation = () => {
        let isValid = true;

        const newErrors = {
            titleError: "",
            descriptionError: "",
            dateError: ""
        }

        if (!formData.title.trim()) {
            newErrors.titleError = "Title is required"
            isValid = false;
        }
        if (!formData.description.trim()) {
            newErrors.descriptionError = "Description is required"
            isValid = false;
        }
        if (!formData.date.trim()) {
            newErrors.dateError = "Date is required"
            isValid = false;
        }
        const currentDate = new Date().toISOString().split("T")[0];
        if (formData.date < currentDate) {
            newErrors.dateError = "Date cannot be in past"
            isValid = false;
        }

        return { newErrors, isValid };
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const { newErrors, isValid } = handleValidation();
        setError(newErrors)

        if (!isValid) return

        if (id) {
            handleEditTodo();
        } else {
            handleAddTodo()
        }
        navigate("/");
    };

    return (
        <form onSubmit={handleSubmit} className="todo-container">
            <InputElement
                type="text"
                name="title"
                placeholder="Enter Task"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-container"
                autoFocus="on"
                error={error.titleError}
            />
            <TextArea
                name="description"
                placeholder="Description"
                value={formData.description}
                className="input-container"
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                error={error.descriptionError}
            />
            <InputElement
                type="date"
                name="date"
                value={formData.date}
                className="input-container"
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                error={error.dateError}
            />
            <Select
                name="priority"
                value={formData.priority}
                className="input-container"
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                options={[
                    { label: "Low", value: "low" },
                    { label: "Medium", value: "medium" },
                    { label: "High", value: "high" }
                ]}
            />
            <Select
                name="completed"
                value={formData.completed ? "completed" : "pending"}
                className="input-select"
                onChange={(e) => setFormData({ ...formData, completed: e.target.value === "completed" })}
                options={[
                    { label: "Pending", value: "pending" },
                    { label: "Completed", value: "completed" }
                ]}
            />

            <Button label={id ? "Update" : "Submit"} type="submit" />
        </form>
    );
};

export default Form;
