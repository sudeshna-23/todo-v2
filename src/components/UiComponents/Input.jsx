import ErrorSpan from "./ErrorSpan/ErrorSpan";

const InputElement = (props) => {
    const {type= "text", name, placeholder, value,onChange, className,autoFocus,error} =props;
    return (
        <>
            <input
            type = {type}
            name = {name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={className}
            autoFocus={autoFocus}
            autoComplete="off"
        />
        <ErrorSpan message={error}/>
        </>
        
    )
}

export default InputElement;