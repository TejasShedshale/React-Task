// eslint-disable-next-line no-unused-vars
import React from "react";

const SearchInput = () => {
  return (
    <div className="search-container">
      <input type="text" placeholder="search" />
      <svg
        fill="#000000"
        width="30px"
        height="30px"
        viewBox="-2.5 -2.5 24 24"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMinYMin"
        className="jam jam-search"
      >
        <path d="M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zm6.32-1.094l3.58 3.58a1 1 0 1 1-1.415 1.413l-3.58-3.58a8 8 0 1 1 1.414-1.414z" />
      </svg>
    </div>
  );
};

export default SearchInput;
