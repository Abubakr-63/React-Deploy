import { IconButton, Menu, MenuItem, MenuList } from "@mui/material"
import logo from "../assets/pizzashop.png"
import HeaderAuthButtons from "./Button";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { MenuBook, MenuOpen, MenuOpenOutlined, MenuOpenSharp } from "@mui/icons-material";
export default function Header(){
    return (
        <header className="bg-[#1F0800] text-[#A2A2A2]">
            <section className="flex items-center container mx-auto p-5 justify-between">
            <img src={logo} alt="" />
            <nav className="md:flex hidden gap-10">
                <p className="text-[#FE962A] cursor-pointer">Home</p>
                <p className="cursor-pointer">Menu</p>
                <p className="cursor-pointer">Events</p>
                <p className="cursor-pointer">About us</p>
            </nav>
            <div className="flex items-center">
                <div className="md:block hidden">
                <HeaderAuthButtons title={'Log in'}/>
                </div>
                 <IconButton
        sx={{
          width: '40px',
          height: '40px',
          backgroundColor: '#ff7a1a',
          color: '#ffffff',
          borderRadius: '50%', 
          border: '1px solid rgba(255, 255, 255, 0.2)', 
          '&:hover': {
            backgroundColor: '#e66910',
          },
        }}
      >
        <ShoppingBagOutlinedIcon sx={{ fontSize: '20px' }} />
      </IconButton>
      <div className="md:hidden ml-5 block">
      <MenuOpenSharp/>
      </div>
            </div>
            </section>
        </header>
    )
}