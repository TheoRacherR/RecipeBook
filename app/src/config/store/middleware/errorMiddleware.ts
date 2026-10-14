import type { Middleware, UnknownAction } from "@reduxjs/toolkit";

export const errorMiddleware: Middleware = () => (next) => (action) => {
  const typeAction = action as UnknownAction;

  if (typeAction.type?.endsWith('/rejected')) {
    const payload = typeAction.payload;

    if (payload) {
      // selon les erreurs rediriger
    }
  }

  return next(action);
}