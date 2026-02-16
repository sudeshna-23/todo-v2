import ErrorSpan from "./ErrorSpan/ErrorSpan";

const TextArea = (props) => {
    const { name, placeholder, value, className, onChange,error} = props;

    return (
        <>
            <textarea
                name={name}
                placeholder={placeholder}
                value={value}
                className={className}
                onChange={onChange}
            />
            <ErrorSpan message={error}/>
        </>

    )
}

export default TextArea;