import React from 'react'
  
export const Footer = () => {
  return (
    <footer className="border-t border-(--border) bg-(--bg) text-(--ink) font-(--sans) antialiased">
      <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-(--ink)/40 flex justify-between">
        <span>Carnet — carnet de recettes</span>
        <span>Fait avec Tailwind</span>
      </div>
    </footer>
  )
}
