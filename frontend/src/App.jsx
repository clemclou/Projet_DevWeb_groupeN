import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Sidebar from "./components/sidebar";

import Dashboard from "./views/dashboard";
import Recipes from "./views/recipes";
import Ingredients from "./views/ingredients";
import ShoppingLists from "./views/shoppingLists";
import Explore from "./views/explore";

import "./App.css";

function App() {
    return (
        <BrowserRouter>

            <div className="app">

                <Sidebar />

                <main className="main-content">

                    <Routes>

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/recipes"
                            element={<Recipes />}
                        />

                        <Route
                            path="/ingredients"
                            element={<Ingredients />}
                        />

                        <Route
                            path="/shopping-lists"
                            element={<ShoppingLists />}
                        />

                        <Route
                            path="/explore"
                            element={<Explore />}
                        />

                        <Route
                            path="*"
                            element={<h1>Page introuvable</h1>}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;