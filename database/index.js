const { Op } = require("sequelize");
const {
    connection,
    User,
    Ingredient,
    Recipe,
    ShoppingList,
    RecipeIngredient,
    ShoppingListItem,
} = require("./models");

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isId = (id) => typeof id === "string" && UUID.test(id);
const onlyIds = (ids) => (Array.isArray(ids) ? ids.filter(isId) : []);

const plain = (doc) => (doc ? doc.get({ plain: true }) : null);

const withoutProtected = (fields) => {
    const { id, createdAt, updatedAt, ...rest } = fields;
    return rest;
};

const toRecipe = (doc) => {
    if (!doc) return null;
    const { lines = [], ...recipe } = plain(doc);
    recipe.ingredients = lines
        .sort((a, b) => a.position - b.position)
        .map((line) => ({ ingredientId: line.ingredientId, quantity: line.quantity }));
    return recipe;
};

const toShoppingList = (doc) => {
    if (!doc) return null;
    const { lines = [], ...list } = plain(doc);
    list.items = lines
        .sort((a, b) => a.position - b.position)
        .map((line) => ({ ingredientId: line.ingredientId, quantity: line.quantity, checked: line.checked }));
    return list;
};

const baseRepository = (Model, toObject = plain, include = []) => ({
    async findById(id) {
        if (!isId(id)) return null;
        return toObject(await Model.findByPk(id, { include }));
    },

    async create(data) {
        const doc = await Model.create(withoutProtected(data));
        return this.findById(doc.id);
    },

    async update(id, fields) {
        if (!isId(id)) return null;
        const doc = await Model.findByPk(id);
        if (!doc) return null;
        await doc.update(withoutProtected(fields));
        return this.findById(id);
    },

    async delete(id) {
        if (!isId(id)) return false;
        return (await Model.destroy({ where: { id } })) > 0;
    },

    async count() {
        return Model.count();
    },
});

const deleteByUser = (Model) => async (userId) => {
    if (!isId(userId)) return 0;
    return Model.destroy({ where: { userId } });
};

const visibleTo = (userId) =>
    isId(userId) ? { [Op.or]: [{ isPublic: true }, { userId }] } : { isPublic: true };

const ordered = { order: [["createdAt", "ASC"]] };

// Recettes et listes : les lignes d'ingrédients sont dans une table à part
const withLines = (Model, LineModel, toObject, linesField) => {
    const include = [{ model: LineModel, as: "lines" }];
    const base = baseRepository(Model, toObject, include);

    const saveLines = (ownerKey, ownerId, lines, transaction) =>
        LineModel.bulkCreate(
            lines.map((line, position) => ({ ...line, [ownerKey]: ownerId, position })),
            { transaction }
        );

    const ownerKey = Model === Recipe ? "recipeId" : "shoppingListId";

    return {
        ...base,
        include,

        async create(data) {
            const { [linesField]: lines = [], ...fields } = withoutProtected(data);
            const id = await connection.transaction(async (transaction) => {
                const doc = await Model.create(fields, { transaction });
                await saveLines(ownerKey, doc.id, lines, transaction);
                return doc.id;
            });
            return base.findById(id);
        },

        async update(id, data) {
            if (!isId(id)) return null;
            const { [linesField]: lines, ...fields } = withoutProtected(data);
            const found = await connection.transaction(async (transaction) => {
                const doc = await Model.findByPk(id, { transaction });
                if (!doc) return false;
                await doc.update(fields, { transaction });
                if (lines !== undefined) {
                    await LineModel.destroy({ where: { [ownerKey]: id }, transaction });
                    await saveLines(ownerKey, id, lines, transaction);
                }
                return true;
            });
            return found ? base.findById(id) : null;
        },
    };
};

const recipes = withLines(Recipe, RecipeIngredient, toRecipe, "ingredients");
const shoppingLists = withLines(ShoppingList, ShoppingListItem, toShoppingList, "items");

module.exports = {
    async connect() {
        await connection.authenticate();
        await connection.sync();
        console.log("Base de données PostgreSQL connectée");
    },

    users: {
        ...baseRepository(User),

        async findByEmail(email) {
            const wanted = String(email).trim().toLowerCase();
            return plain(await User.findOne({ where: { email: wanted } }));
        },

        async list() {
            return (await User.findAll(ordered)).map(plain);
        },
    },

    ingredients: {
        ...baseRepository(Ingredient),

        async findVisibleToUser(userId) {
            return (await Ingredient.findAll({ where: visibleTo(userId), ...ordered })).map(plain);
        },

        async findByIds(ids) {
            return (await Ingredient.findAll({ where: { id: onlyIds(ids) } })).map(plain);
        },

        async findVisibleByIds(ids, userId) {
            return (await Ingredient.findAll({
                where: { [Op.and]: [{ id: onlyIds(ids) }, visibleTo(userId)] },
            })).map(plain);
        },

        deleteByUser: deleteByUser(Ingredient),
    },

    recipes: {
        ...recipes,

        async findVisibleToUser(userId) {
            const docs = await Recipe.findAll({ where: visibleTo(userId), include: recipes.include, ...ordered });
            return docs.map(toRecipe);
        },

        deleteByUser: deleteByUser(Recipe),
    },

    shoppingLists: {
        ...shoppingLists,

        async findByUser(userId) {
            if (!isId(userId)) return [];
            const docs = await ShoppingList.findAll({ where: { userId }, include: shoppingLists.include, ...ordered });
            return docs.map(toShoppingList);
        },

        async findByIdAndUser(id, userId) {
            if (!isId(id) || !isId(userId)) return null;
            return toShoppingList(await ShoppingList.findOne({ where: { id, userId }, include: shoppingLists.include }));
        },

        deleteByUser: deleteByUser(ShoppingList),
    },
};
