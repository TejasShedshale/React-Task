// eslint-disable-next-line no-unused-vars
import React from 'react'
import Logo from './Logo'
import HandBurger from './HandBurger'
import SearchInput from './SearchInput'
import Mic from './Mic'
import UserInfo from './UserInfo'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='logo-menu'>
          <HandBurger></HandBurger>
          <Logo></Logo>
        </div>
        <div className="search-mic-container">
          <SearchInput></SearchInput>
          <Mic></Mic>
        </div>
        <UserInfo></UserInfo>
    </div>
  )
}

export default Navbar