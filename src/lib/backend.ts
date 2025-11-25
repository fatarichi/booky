export const backend = {
  AUTH: {
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
  },

  BOOKS: {
    LIST: '/api/books',
    CREATE: '/api/books',
    RECOMMEND: '/api/books/recommend',
    DETAIL: (id: number) => `/api/books/${id}`,
    UPDATE: (id: number) => `/api/books/${id}`,
    DELETE: (id: number) => `/api/books/${id}`,
  },

  AUTHORS: {
    LIST: '/api/authors',
    CREATE: '/api/authors',
    BOOKS_BY_AUTHOR: (id: number) => `/api/authors/${id}/books`,
    UPDATE: (id: number) => `/api/authors/${id}`,
    DELETE: (id: number) => `/api/authors/${id}`,
  },

  CATEGORIES: {
    LIST: '/api/categories',
    CREATE: '/api/categories',
    UPDATE: (id: number) => `/api/categories/${id}`,
    DELETE: (id: number) => `/api/categories/${id}`,
  },

  LOANS: {
    BORROW: '/api/loans',
    RETURN: (id: number) => `/api/loans/${id}/return`,
    MY_LOANS: '/api/loans/my',
  },

  ADMIN: {
    CREATE_LOAN: '/api/admin/loans',
    UPDATE_LOAN: (id: number) => `/api/admin/loans/${id}`,
    OVERDUE_LOANS: '/api/admin/loans/overdue',
    ADMIN_OVERVIEW: '/api/admin/overview',
    CREATE_AUTHOR: '/api/authors',
    UPDATE_AUTHOR: (id: number) => `/api/authors/${id}`,
    DELETE_AUTHOR: (id: number) => `/api/authors/${id}`,
    DELETE_BOOK: (id: number) => `/api/books/${id}`,
    CREATE_CATEGORY: '/api/categories',
    UPDATE_CATEGORY: (id: number) => `/api/categories/${id}`,
    DELETE_CATEGORY: (id: number) => `/api/categories/${id}`,
  },

  ME: {
    PROFILE: '/api/me',
    UPDATE: '/api/me',
    LOANS: '/api/me/loans',
    REVIEWS: '/api/me/reviews',
  },

  REVIEWS: {
    CREATE_OR_UPDATE: '/api/reviews',
    LIST_BY_BOOK: (bookId: number) => `/api/reviews/book/${bookId}`,
    DELETE: (id: number) => `/api/reviews/${id}`,
  },

  CART: {
    GET: '/api/cart',
    CLEAR: '/api/cart',
    ADD_ITEM: '/api/cart/items',
    UPDATE_ITEM: (itemId: number) => `/api/cart/items/${itemId}`,
    DELETE_ITEM: (itemId: number) => `/api/cart/items/${itemId}`,
  },
};
