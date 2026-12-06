
const crypto = require("crypto");

const store = {
  users: [],
  ingredients: [],
  recipes: [],
  shoppingLists: []
};

const clone = (value) =>
  value === undefined || value === null ? null : structuredClone(value);

const now = () => new Date().toISOString();
const sameId = (a, b) => String(a) === String(b);

const baseRepository = (name) => ({
  async findById(id) {
    return clone(store[name].find((doc) => sameId(doc.id, id)));
  },

  async create(data) {
    const timestamp = now();
    const doc = {
      ...structuredClone(data),
      id: crypto.randomUUID(),
      createdAt: timestamp,
      updatedAt: timestamp
    };
    store[name].push(doc);
    return clone(doc);
  },

  async update(id, fields) {
    const doc = store[name].find((d) => sameId(d.id, id));
    if (!doc) return null;

    const { id: _id, createdAt: _createdAt, ...safeFields } =
      structuredClone(fields);

    Object.assign(doc, safeFields, { updatedAt: now() });
    return clone(doc);
  },

  async delete(id) {
    const index = store[name].findIndex((d) => sameId(d.id, id));
    if (index === -1) return false;
    store[name].splice(index, 1);
    return true;
  },

  async count() {
    return store[name].length;
  }
});

const deleteByUser = (name) => async (userId) => {
  const before = store[name].length;
  store[name] = store[name].filter((d) => !sameId(d.userId, userId));
  return before - store[name].length;
};

const isVisibleTo = (doc, userId) => doc.isPublic === true || sameId(doc.userId, userId);

module.exports = {
  async connect() {
    console.log(
      "Base de donnees en memoire prete (donnees perdues a chaque redemarrage)"
    );
  },

  users: {
    ...baseRepository("users"),

    async findByEmail(email) {
      const wanted = String(email).trim().toLowerCase();
      return clone(store.users.find((u) => u.email === wanted));
    },

    async list() {
      return clone(store.users);
    }
  },

  ingredients: {
    ...baseRepository("ingredients"),

    async findVisibleToUser(userId) {
      return clone(store.ingredients.filter((i) => isVisibleTo(i, userId)));
    },

    async findByIds(ids) {
      return clone(store.ingredients.filter((i) => ids.some((id) => sameId(i.id, id))));
    },

    async findVisibleByIds(ids, userId) {
      return clone(
        store.ingredients.filter(
          (i) => ids.some((id) => sameId(i.id, id)) && isVisibleTo(i, userId)
        )
      );
    },

    deleteByUser: deleteByUser("ingredients")
  },

  recipes: {
    ...baseRepository("recipes"),

    async findVisibleToUser(userId) {
      return clone(store.recipes.filter((r) => isVisibleTo(r, userId)));
    },

    deleteByUser: deleteByUser("recipes")
  },

  shoppingLists: {
    ...baseRepository("shoppingLists"),

    async findByUser(userId) {
      return clone(store.shoppingLists.filter((l) => sameId(l.userId, userId)));
    },

    async findByIdAndUser(id, userId) {
      return clone(
        store.shoppingLists.find((l) => sameId(l.id, id) && sameId(l.userId, userId))
      );
    },

    deleteByUser: deleteByUser("shoppingLists")
  }
};
