import Button from "../../components/UiComponents/button/button"
import { useState, useEffect, useMemo, useCallback, useContext } from "react"
import TodoContainer from "../../components/common/todoContainer"
import Pagination from "../../components/UiComponents/Pagination"
import InputElement from "../../components/UiComponents/Input"
import { TodoContext } from "../../context/TodoContext"
import { Link } from "react-router-dom"

const Todo = () => {
    const { state, dispatch } = useContext(TodoContext);
    const { todos, page } = state;

    const [searchText, setSearchText] = useState("")
    const [delaySearch, setDelaySearch] = useState(searchText)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDelaySearch(searchText)
        }, 200);

        return () => clearTimeout(timer);
    }, [searchText]);

    const filterTodo = useMemo(() => {
        if (!searchText.trim()) {
            return todos

        } else {
            return todos.filter(todo => todo.title.toLowerCase().includes(delaySearch.toLowerCase()));
        }
    }, [todos, delaySearch])


    const paginatedTodos = useMemo(() => {
        const start = (page - 1) * 5;
        return filterTodo.slice(start, start + 5)
    }, [page, filterTodo])

    const totalPages = Math.ceil(filterTodo.length / 5);
    const goPrev = useCallback(() => {
        dispatch({
            type: "SET_PAGE",
            payload: Math.max(page - 1, 1)
        });
    }, [page, dispatch])

    const goNext = useCallback(() => {
        dispatch({
            type: "SET_PAGE",
            payload: Math.min(page + 1, totalPages)
        });
    }, [page, totalPages, dispatch])

    useEffect(() => {
        if (todos.length > 0) return;

        const fetchTodos = async () => {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/todos"
                )
                const data = await response.json()

                const mappedTodo = data.map(todo => ({
                    ...todo,
                    description: todo.title,
                    date: new Date().toISOString().split("T")[0],
                    priority: "medium"
                }));

                dispatch({
                    type: "SET_TODOS",
                    payload: mappedTodo
                });
            } catch (error) {
                console.error("Error fetching todos:", error)
            }
        }
        fetchTodos();
    }, [])

    return (
        <div className="main-container">
            <h1 className="todo-heading">Todo App</h1>
            <Link to="/add">
                <Button label="Add Task" variant="primary" />
            </Link>

            <InputElement type="text" name="search" value={searchText} placeholder="Search" onChange={(e) => setSearchText(e.target.value)} className="input-container search-input" />
            <ul className="todos-container">
                <TodoContainer todoList={paginatedTodos}
                />
            </ul>
            <Pagination
                page={page}
                goPrev={goPrev}
                goNext={goNext}
                totalPages={totalPages}
            />
            {/* {isFormOpen && <Model onClose={() => { dispatch({ type: "TOGGLE_FORM", payload: false }), dispatch({ type: "SET_EDIT_TODO", payload: null }) }} >
                <Form
                    setPage={setPage} />
            </Model>} */}
        </div>
    );

}

export default Todo;