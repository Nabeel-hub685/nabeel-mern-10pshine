import React from 'react'
import { MdOutlinePushPin, MdCreate, MdDelete } from "react-icons/md"

export default function NoteCard({ title, date, content, tags, isPinned, onEdit, onDelete, onPinNote, onViewNotes, formatDate }) {



  return (
    <div className='border border-slate-200 rounded p-4 bg-white hover:shadow-xl dark:hover:shadow-black transition-all ease-in-out drop-shadow cursor-pointer  dark:bg-[#111827]  dark:border-slate-800 shadow-sm  '
      onClick={onViewNotes}>
      <div className='flex items-center justify-between '>
        <div>
          <h6 className='font-medium text-md text-black dark:text-white'>{title}</h6>
          <span className='text-sm text-slate-500  dark:text-slate-400'>{formatDate(date)}</span>
        </div>
        <MdOutlinePushPin className={`text-xl  cursor-pointer hover:text-blue-600  ${isPinned ? 'text-blue-600' : 'text-slate-400'}`} onClick={(e) => {
          e.stopPropagation();
          onPinNote();
        }} />

      </div>

      {/* Content Section - Character limit + Line breaks fix */}
      <div className='text-xs text-slate-600 mt-2 overflow-hidden dark:text-slate-400'>
        <div
          className='leading-relaxed whitespace-pre-line line-clamp-2'
          style={{
            display: '-webkit-box',
            WebkitLineClamp: '2', // Sirf 2 lines dikharhy
            WebkitBoxOrient: 'vertical',
            maxHeight: '2.8rem', // Is se zyada height nahi badhaani
          }}
          dangerouslySetInnerHTML={{
            __html: content?.length > 80 ? content.slice(0, 80) + "..." : content
          }}
        />
      </div>


  
      {/* Tags Section  */}
      <div className='flex items-center justify-between mt-4 '>
        <div className='flex flex-wrap gap-2'>
          {tags.map((tag, index) => (
            <span
              key={index}
              className='text-[10px] font-medium px-2 py-1 rounded transition-colors
          
          bg-blue-50 text-blue-600 
          dark:text-blue-300
          dark:bg-slate-700 '
            >
              {`#${tag}`}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <MdCreate
            className='text-lg text-slate-400 hover:text-green-600 transition-colors'
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
          />
          <MdDelete
            className='text-lg text-slate-400 hover:text-red-500 transition-colors'
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
          />
        </div>
      </div>
    </div>
  )
}
