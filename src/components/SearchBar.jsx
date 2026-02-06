import React, {useRef} from 'react'
import search_icon from '../assets/search.png'


const SearchBar = ({ onSearch }) => {
  const inputRef = useRef();

  const handleSearch = () => {
    onSearch(inputRef.current.value);
  }

  return(
    <div className="search-bar">
      <input ref={inputRef} type="text" placeholder="Search city"/>
      <img src={search_icon} alt="search" onClick={handleSearch}/>
    </div>
  );
};

export default SearchBar;