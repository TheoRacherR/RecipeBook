import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './assets/index.css'
import { PageHome } from '@pages/PageHome'
import { PageNewRecipe } from '@pages/PageNewRecipe'
import { PageIngredient } from '@pages/PageIngredient'
import { PageCalendar } from '@pages/PageCalendar'
import { path } from '@utils/path';
import { PageListRecipe } from '@pages/PageListRecipe'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="bg-(--bg) text-(--ink) font-(--sans) antialiased">
      <BrowserRouter>
        <Routes>
          <Route path={path.home} element={<PageHome />} />
          <Route path={path.newRecipe} element={<PageNewRecipe />} />
          <Route path={path.listRecipe} element={<PageListRecipe />} />
          <Route path={path.ingredient} element={<PageIngredient />} />
          <Route path={path.calendar} element={<PageCalendar />} />
        </Routes>
      </BrowserRouter>
    </div>
  </StrictMode>,
)
