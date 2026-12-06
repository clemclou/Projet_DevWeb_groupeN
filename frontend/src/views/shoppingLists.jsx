
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../components/button";
import ConfirmModal from "../components/confirmModal";
import ShoppingListCard from "../components/shoppingListCard";

function ShoppingLists({
    shoppingLists,
    ingredients,
    deleteShoppingList,
    toggleShoppingItem
}) {

    const navigate = useNavigate();

    const [selectedList, setSelectedList] = useState(null);

    async function confirmDelete() {

        const success = await deleteShoppingList(
            selectedList.id
        );

        if (success) {
            setSelectedList(null);
        }
    }

    return (
        <div>

            <div className="page-header">

                <div>

                    <h1>Listes de courses</h1>

                    <p className="subtitle">
                        Organisez vos courses et vos prochains repas.
                    </p>

                </div>

                <Button
                    content="+ Nouvelle liste"
                    handleClick={() =>
                        navigate("/shopping-lists/new")
                    }
                />

            </div>

            <div className="shopping-lists-grid">

                {shoppingLists.map(list => (
                    <ShoppingListCard
                        key={list.id}
                        list={list}
                        ingredients={ingredients}
                        onDelete={setSelectedList}
                        onToggle={toggleShoppingItem}
                    />
                ))}

            </div>

            {shoppingLists.length === 0 && (
                <div className="empty-state">
                    Vous n'avez aucune liste de courses.
                </div>
            )}

            {selectedList && (
                <ConfirmModal
                    title="Supprimer la liste"
                    message={`Voulez-vous vraiment supprimer ${selectedList.name} ?`}
                    onConfirm={confirmDelete}
                    onCancel={() => setSelectedList(null)}
                />
            )}

        </div>
    );
}

export default ShoppingLists;
