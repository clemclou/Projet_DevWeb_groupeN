
import Button from "./button";

function ConfirmModal({
    title,
    message,
    onConfirm,
    onCancel
}) {
    return (
        <div className="modal-overlay">

            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-label={title}
            >

                <h2>{title}</h2>

                <p>{message}</p>

                <div className="modal-actions">

                    <Button
                        content="Annuler"
                        color="#7a8980"
                        handleClick={onCancel}
                    />

                    <Button
                        content="Confirmer"
                        color="#c44b4b"
                        handleClick={onConfirm}
                    />

                </div>

            </div>

        </div>
    );
}

export default ConfirmModal;
