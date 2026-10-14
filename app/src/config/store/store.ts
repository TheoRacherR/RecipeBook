import { daycalendarReducer } from './slice/dayCalendar/dayCalendarReducer';
import {
  type Action,
  combineReducers,
  configureStore,
  type ThunkAction,
} from "@reduxjs/toolkit";
import type { TypedUseSelectorHook } from "react-redux";
import {
  useDispatch as useReduxDispatch,
  useSelector as useReduxSelector,
} from "react-redux";
import { loggerMiddleware } from "@config/store/middleware/loggerMiddleware";
import { errorMiddleware } from "@config/store/middleware/errorMiddleware";
import { recipeReducer } from "@config/store/slice/recipe/recipeReducer";
import { categoryReducer } from "@config/store/slice/catgeory/categoryReducer";
import { ingredientReducer } from '@config/store/slice/ingredient/ingredientReducer';
import { stepReducer } from '@config/store/slice/step/stepReducer';
import { tagReducer } from '@config/store/slice/tag/tagReducer';

export const rootReducer = combineReducers({
  category: categoryReducer,
  dayCalendar: daycalendarReducer,
  ingredient: ingredientReducer,
  recipe: recipeReducer,
  step: stepReducer,
  tag: tagReducer,
});

export const setupStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat([loggerMiddleware, errorMiddleware]),
  });
};
export const store = setupStore();

export const useDispatch = () => useReduxDispatch<ReduxDispatch>();
export const useSelector: TypedUseSelectorHook<ReduxState> = useReduxSelector;

export type ReduxStore = typeof store;
export type ReduxState = ReturnType<typeof store.getState>;
export type ReduxDispatch = typeof store.dispatch;
export type ReduxThunkAction<ReturnType = void> = ThunkAction<
  ReturnType,
  ReduxStore,
  unknown,
  Action
>;
export type RootState = ReturnType<typeof rootReducer>;
