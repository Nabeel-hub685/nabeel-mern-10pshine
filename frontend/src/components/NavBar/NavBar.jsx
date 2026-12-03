import React, { useEffect, useState } from 'react'
import ProfileInfo from '../cards/ProfileInfo'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../SearchBar/SearchBar';



export default function NavBar({ userInfo, searchHandler, isSearchNeeded, showSettings = true , query, setQuery , setIsLoading  }) {


    // const [query, setQuery] = useState("")

    const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");

    useEffect(() => {
        // Ye logic HTML ke root element par 'dark' class lagaye gi ya hataye gi
        if (isDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [isDark]);


    useEffect(() => {
       
        setIsLoading?.(true)
        
        const delayDebounceFn = setTimeout(() => {

            searchHandler?.(query);
        }, 250);


        return () => clearTimeout(delayDebounceFn);
    }, [query]);



    const onClearSearch = () => {
        setQuery("");


    }

    const navigate = useNavigate();

    const onLogOut = () => {
        // localStorage.clear();


        localStorage.removeItem("token");
        localStorage.removeItem("userInfo");

        navigate("/login")

    }

    const onChange = (e) => {
        setQuery(e.target.value);

    }

    return (

        <div className="bg-white dark:bg-[#111827] flex items-center justify-between px-[36px] py-[6px] gap-2 drop-shadow sticky top-0 w-full z-100   transition-colors   duration-300 dark:border-b dark:border-slate-800/50">
            <h1 className='text-[27px] font-bold text-blue-600 py-2 '>
                Notes!
            </h1>

            {(userInfo && isSearchNeeded) && (
                <SearchBar
                    value={query}
                    onChange={onChange}
                    onClearSearch={onClearSearch}
                />
            )}

            {!userInfo && <button
                onClick={() => setIsDark(!isDark)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:hover:bg-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-white transition-all text-xl shadow-sm active:scale-90 hover:cursor-pointer"
            >
                {isDark ? "☀️" : "🌙"}
            </button>}




            {userInfo && (
                <div className="flex items-center gap-5">
                    {/* VIP Logic: Sirf tab dikhao jab showSettings true ho */}
                    {showSettings && (

                        <button
                            onClick={() => navigate("/update-profile")}
                            className="text-[13px] font-semibold transition-all duration-300 px-4 py-1.5 rounded-full  active:scale-95 hover:cursor-pointer
    /* Light Mode: Grey bg, black text, darker grey on hover */
    bg-slate-100 text-black  hover:bg-slate-200 
    /* Dark Mode: Navy/Slate bg, white text, lighter slate on hover */
    dark:bg-slate-800 dark:text-white  dark:hover:bg-slate-700"
                        >
                            Settings
                        </button>
                    )}


                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-xl shadow-sm active:scale-90 hover:cursor-pointer"
                    >
                        {isDark ? "☀️" : "🌙"}
                    </button>

                    <ProfileInfo userInfo={userInfo} onLogOut={onLogOut} />
                </div>
            )}
        </div>
    )
}