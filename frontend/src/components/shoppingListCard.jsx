
import { useNavigate } from "react-router-dom";
import {
    ShoppingCart,
    Pencil,
    Trash2
} from "lucide-react";

function ShoppingListCard({
    list,
    ingredients,
    onDelete,
    onToggle
}) {

    const navigate = useNavigate();

    const checkedCount = list.items.filter(item =>
        item.checked
    ).length;

    const progress = list.items.length > 0
        ? checkedCount / list.items.length * 100
        : 0;

    return (
        <div className="shopping-list-card">

            <div className="shopping-list-header">

                <ShoppingCart size={25} />

                <h2>{list.name}</h2>

                <div className="table-actions">

                    <button
                        className="icon-button"
                        title="Modifier"
                        onClick={() =>
                            navigate(`/shopping-lists/${list.id}/edit`)
                        }
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        className="icon-button delete-button"
                        title="Supprimer"
                        onClick={() => onDelete(list)}
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </div>

            <p className="muted-text">
                {checkedCount}/{list.items.length} ingrédients achetés
            </p>

            <div className="progress-bar">

                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />

            </div>

            <div className="shopping-items">

                {list.items.map(item => {

                    const ingredient = ingredients.find(element =>
                        element.id === item.ingredientId
                    );

                    return (
                        <label
                            className={
                                item.checked
                                    ? "shopping-item checked-item"
                                    : "shopping-item"
                            }
                            key={item.ingredientId}
                        >

                            <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() =>
                                    onToggle(list.id, item.ingredientId)
                                }
                            />

                            <span className="shopping-item-name">
                                {ingredient?.name ||
                                    item.name ||
                                    "Ingrédient supprimé"}
                            </span>

                            <span className="shopping-item-quantity">
                                {item.quantity}{" "}
                                {ingredient?.unit || item.unit}
                            </span>

                        </label>
                    );
                })}

                {list.items.length === 0 && (
                    <p className="muted-text">
                        Cette liste est vide.
                    </p>
                )}

            </div>

        </div>
    );
}

export default ShoppingListCard;
