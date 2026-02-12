// 

import React, { useState } from "react";
import { MdAdd, MdClose } from "react-icons/md";

const TagInput = ({ tags, setTags }) => {

  const [inputValue, setInputValue] = useState("");

  const InputChangeHandler = (e) => {
    setInputValue(e.target.value);



  }

  const addNewTag = () => {
    if (inputValue.trim() !== "") {

       setTags((prev) =>{
        return  [...prev, inputValue.trim()]

      })
    }

    setInputValue("");
    

  }


  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      addNewTag()
    }

  }


  const handleRemoveTag = (tagToRemove) => {

    setTags(tags.filter((tag) => tag !== tagToRemove))
  }



  return (
    <div>

      <div className="flex items-center gap-2 flex-wrap mt-2 ">
        {/* Yahan  tags ko map karke dikhaarhy */}
        {tags?.length > 0 && tags.map((tag, index) => {
          return (
            <span key={index} className="flex items-center gap-2  border-slate-200 text-sm text-slate-900 bg-slate-100 px-1.5 rounded mb-2 dark:text-blue-300 dark:dark:border-slate-700 border-[1.4px] dark:bg-[#12171f] hover:cursor-pointer ">
              #{tag}
              <button className="hover:cursor-pointer"
                onClick={()=>{handleRemoveTag(tag)}}
              ><MdClose /></button>
            </span>
          )

        })}


      </div>

      <div className="flex items-center gap-4 ">
        <input
          type="text"
          className="text-sm bg-transparent border-[1.4px] border-slate-200 dark:placeholder:text-slate-400 px-3 py-2 rounded outline-none  dark:text-white dark:border-slate-700"
          placeholder="Add tag"
          onChange={InputChangeHandler}
          onKeyDown={handleKeyDown}
          value={inputValue}
        />

        <button
          className="w-8 h-8 flex items-center justify-center rounded border-[1.4px] border-blue-600 hover:bg-blue-600 group cursor-pointer dark:border-slate-700  dark:bg-slate-800 dark:hover:bg-blue-600 dark:hover:text-white dark:hover:border-none transition-all"
          onClick={addNewTag}
        >
          <MdAdd className="text-2xl text-blue-700 dark:text-white group-hover:text-white " />
        </button>
      </div>
    </div>
  );
};

export default TagInput;