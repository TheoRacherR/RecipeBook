import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Provider } from "react-redux";
import './assets/index.css'
import { PageNewRecipe } from '@pages/PageNewRecipe'
import { PageIngredient } from '@pages/PageIngredient'
import { PageCalendar } from '@pages/PageCalendar'
import { path } from '@utils/path';
import { PageListRecipe } from '@pages/PageListRecipe'
import { store } from '@config/store/store';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      <div className="bg-(--bg) text-(--ink) font-(--sans) antialiased">
        <BrowserRouter>
          <Routes>
            <Route path={path.newRecipe} element={<PageNewRecipe />} />
            <Route path={path.listRecipe} element={<PageListRecipe />} />
            <Route path={path.ingredient} element={<PageIngredient />} />
            <Route path={path.calendar} element={<PageCalendar />} />
            <Route path={path.all} element={<PageListRecipe />} />
          </Routes>
        </BrowserRouter>
      </div>
    </StrictMode>,
  </Provider>
)
