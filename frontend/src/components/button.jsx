function Button({
    content,
    handleClick,
    color = "var(--primary-solid)"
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