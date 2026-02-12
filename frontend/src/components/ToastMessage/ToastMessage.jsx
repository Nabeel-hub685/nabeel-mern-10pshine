import React, { useEffect } from 'react'
import { LuCheck } from 'react-icons/lu'
import { MdDeleteOutline } from 'react-icons/md'
export default function ToastMessage({ isShown, message, type, onClose }) {

    console.log(onClose)

    useEffect(() => {
        // Sirf tab timer lagao jab toast dikh raha ho
        if (isShown) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);

            return () => {
                clearTimeout(timer); // Correct cleanup
            };
        }
    }, [isShown]); // Ab ye sirf tab chalega jab isShown true/false hoga



    return (

        <div className={`fixed top-20 right-7 transition-all duration-300 ${isShown ? 'opacity-100' : 'opacity-0'} z-50`}>
            {/* Main Container*/}
            <div className={`min-w-52 bg-white dark:bg-[#0e1321] border border-slate-200 dark:border-slate-800 shadow-2xl rounded-md relative overflow-hidden
        ${type === "delete" ? "after:bg-red-500" : "after:bg-green-500"} 
        mb-4 after:w-1 after:h-full after:absolute after:top-0 after:left-0 after:rounded-l-lg`}>

                <div className='flex items-center gap-3 py-2 px-4 '>
                    {/* Icon Circle*/}
                    <div className={`flex items-center justify-center w-9 h-9 rounded-full 
                ${type === "delete" ? "bg-red-100 dark:bg-red-500/20" : "bg-green-100 dark:bg-green-500/20"}`}>

                        {type === 'delete' ? (
                            <MdDeleteOutline className="text-red-500 text-xl" />
                        ) : (
                            <LuCheck className="text-xl text-green-500" />
                        )}
                    </div>

                    {/* Message Text: Dark mode mein text white ho jayega */}
                    <p className='text-sm text-slate-800 dark:text-slate-200 font-medium'>
                        {message}
                    </p>
                </div>
            </div>
        </div>



    )
}
