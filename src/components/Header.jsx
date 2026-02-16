import React, { useEffect, useState } from 'react'
import '../css/Header.css'
import { FaBasketShopping } from "react-icons/fa6";
import { CiLight } from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import { useDispatch, useSelector } from 'react-redux';
import { setDrawer } from '../redux/slices/basketSlice';

function Header() {
    const [theme, setTheme] = useState(false)

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { products } = useSelector((store) => store.basket)

    const changeTheme = () => {
        const root = document.getElementById('root')
        setTheme(!theme)
        if (theme) {
            root.style.backgroundColor = "black"
            root.style.color = "#fff"
        }
        else {
            root.style.backgroundColor = "#fff"
            root.style.color = "black"
        }
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className='flex-row' onClick={() => navigate("/")}>
                <img src='./src/images/logo.png' className='logo'></img>
                <p className='logo-text'>BOZKURT</p>
            </div>

            <div className='flex-row'>
                <input className='search-input' type='text' placeholder='Searching' />
                <div>
                    {theme ? <FaMoon className='icon' onClick={changeTheme} /> : <CiLight className='icon' onClick={changeTheme} />}
                    <Badge onClick={() => dispatch(setDrawer())} badgeContent={products.length} color="error">
                        <FaBasketShopping style={{ marginRight: '15px' }} className='icon' />
                    </Badge>
                </div>

            </div>
        </div >
    )
}

export default Header