import React from 'react'
import NoteTaking from '../../assets/notesPic.png'
import noNotesMatching from '../../assets/noNotesMatching.png'

export default function EmptyCard({ setOpenAddEditModal, query }) {
  console.log(query)
  
  const isSearching = query && query.trim().length > 0;
  return (
    <div className="flex flex-col items-center justify-center h-[88.2vh] bg-white dark:bg-[#0e1321] transition-colors duration-300">
      <div className="flex flex-col items-center max-w-[450px] text-center gap-6">
        {/* Image: Iski opacity kam karke dark mode ke liye set kiya */}
        <img 
          src={isSearching ?  noNotesMatching : NoteTaking} 
          alt="No Notes" 
          className="w-64 h-64 object-contain opacity-80 dark:opacity-50 dark:filter dark:brightness-110" 
        />

        {/* Dynamic Text */}
        <p className="text-lg font-medium text-slate-700 dark:text-slate-400 leading-relaxed px-4">
          {isSearching
            ? `Oops! No notes matching "${query}". Try a different keyword?` 
            : "Your journey starts here! Click the button to create your first note."}
        </p>

        {/* Action Button: Sirf tab dikhao jab search na ho */}
        {!isSearching && (
          <button 
            onClick={() => setOpenAddEditModal({ isShown: true, type: "add", data: null })}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
          >
            Add Your First Note
          </button>
        )}
      </div>
    </div>
  )
}