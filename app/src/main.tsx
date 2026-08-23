import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import { PageHome } from '@pages/PageHome'
import { PageNewRecipe } from '@pages/PageNewRecipe'
import { PageNewIngredient } from '@pages/PageNewIngredient'
import { PageCalendar } from '@pages/PageCalendar'
import { Header } from '@components/Global/Menu/Header'
import { Footer } from '@components/Global/Footer/Footer'
import { path } from '@utils/path';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header />
    <div className="bg-(--bg) text-(--ink) font-(--sans) antialiased">
      <BrowserRouter>
        <Routes>
          <Route path={path.home} element={<PageHome />} />
          <Route path={path.newRecipe} element={<PageNewRecipe />} />
          <Route path={path.newIngredient} element={<PageNewIngredient />} />
          <Route path={path.calendar} element={<PageCalendar />} />
        </Routes>
      </BrowserRouter>
    </div>
    <Footer />
  </StrictMode>,
)
