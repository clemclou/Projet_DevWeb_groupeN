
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
                        color="var(--neutral-solid)"
                        handleClick={onCancel}
                    />

                    <Button
                        content="Confirmer"
                        color="var(--danger-solid)"
                        handleClick={onConfirm}
                    />

                </div>

            </div>

        </div>
    );
}

export default ConfirmModal;
