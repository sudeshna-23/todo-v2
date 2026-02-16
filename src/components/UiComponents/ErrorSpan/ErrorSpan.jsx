import './ErrorSpan.css'

const ErrorSpan = ({message}) => {
    if(!message) return null;
    return (
        <span className="error-span">{message}</span>
    )
}

export default ErrorSpan;