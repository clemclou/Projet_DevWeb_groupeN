function Button({
    content,
    handleClick,
    color = "#26845a"
}) {
    return (
        <button
            className="custom-button"
            style={{ backgroundColor: color }}
            onClick={handleClick}
            type="button"
        >
            {content}
        </button>
    );
}

export default Button;