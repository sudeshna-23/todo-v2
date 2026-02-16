import './button.css'

const Button = ({ label, onClick, type = "button",className ="button" ,variant= "primary"}) => {
    const baseClass = "btn";
    const variantClass = `btn-${variant}`
    return (
        <button type = {type} className= {`${baseClass} ${variantClass} ${className}`} onClick={onClick} variant = {variant}>{label}</button>
    )
}

export default Button;