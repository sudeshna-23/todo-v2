const Select = (props) => {
    const { name, value, className, onChange, options } = props;
    return (
        <select
            name={name}
            value={value}
            className={className}
            onChange={onChange}
        >
            {options.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    )

}

export default Select;