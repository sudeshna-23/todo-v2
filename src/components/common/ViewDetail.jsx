const ViewDetail = ({todo}) => {
    return (
        <div className="todo-description">
            <p>{todo.description}</p>
            <p>{todo.date}</p>
            <p>{todo.priority}</p>
        </div>
    )
}

export default ViewDetail;