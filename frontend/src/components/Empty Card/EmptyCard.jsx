// import React from 'react'
// import NoteTaking from '../../assets/notesPic.png'
// export default function EmptyCard({setOpenAddEditModal, query }) {
//     return (
//         <>
//             <div className='container mx-auto px-14 py-8 flex justify-center  dark:bg-[#0e1321] h-[88.2vh] bg-white  '>
//                 <div className='w-[50%] h-[50%] '>
//                     <div className='flex flex-col items-center justify-center font-bold text-2xl text-blue-700 gap-10 mt-7'>

//                         <img src={NoteTaking} alt="Note Taking" className="w-70 h-70 object-contain bg-white" />

                       

//                         <button onClick={() => {
//                             setOpenAddEditModal({
//                                 isShown: true,
//                                 type: "add",
//                                 data: null
//                             })
//                         }} className='px-3 h-16 flex items-center justify-center rounded-2xl cursor-pointer bg-blue-200 border  '>{query ? ("No notes matching your search!"): ("Create your first note")}
         
//                         </button>

//                     </div>
//                 </div>
//             </div>
//         </>
//     )
// }


// import React from 'react'
// import NoteTaking from '../../assets/notesPic.png'


// export default function EmptyCard({ setOpenAddEditModal, query }) {
//   return (
//     <div className="flex flex-col items-center justify-center mt-20 transition-all duration-500 dark:bg-[#0e1321]">
//       {/* Dynamic Image: Search ke liye alag image */}
//       <img 
//         src={ NoteTaking} 
//         alt="Status" 
//         className="w-60 h-60 object-contain opacity-80 dark:opacity-70 dark:filter dark:brightness-90" 
//       />

//       {/* Dynamic Message */}
//       <p className="w-1/2 text-sm font-medium text-slate-700 dark:text-slate-300 text-center leading-7 mt-5 italic">
//         {query 
//           ? `Vro! No notes matching "${query}". Try searching something else?` 
//           : "Start your journey! Click the button below to create your very first note."}
//       </p>

//       {/* Action Button: Sirf tab dikhao jab search na ho rahi ho */}
//       {!query && (
//         <button 
//           onClick={() => setOpenAddEditModal({ isShown: true, type: "add", data: null })}
//           className="mt-6 px-6 py-2 bg-blue-100 text-blue-700 font-semibold rounded-full hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-sm dark:bg-slate-800 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white"
//         >
//           Add Your First Note
//         </button>
//       )}
//     </div>
//   )
// }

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