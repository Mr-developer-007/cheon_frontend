import React, { useEffect, useState } from "react";

import { FiMenu, FiX, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCube, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-cube";
import { useDispatch, useSelector } from "react-redux";
import { getCategory } from "./Store/categorySlice";
import Link from "next/link";
import { getTopWere } from "./Store/topWereSlice";
import { getBottomWere } from "./Store/bottomWereSlice";
import LoginPopup from "./SignUp"
import { toggle } from "./Store/LoginPopup";
import { getUser } from "./Store/userSlice";
import { useRouter } from "next/navigation";
import SearchInput from "./SearchInput";
const Header = () => {
  const [open, setOpen] = useState(false);
    const [closeInput, setCloseInput] = useState(false);

const {showPopup} =useSelector(state=>state.toggleUser)
const {isAuthenticated,userData} =useSelector(state=>state.user)
 const route = useRouter()
const dispatch =useDispatch()

  const nav = [ {title:"Home",link:"/"},
    {title:"Collection",link:"/collections"},  
    {title:"Top Wear",link:"/products?type=top-wear"},
    {title:"Bottom Wear",link:"/products?type=bottom-wear"},
    {title:"Track Order",link:"/"}, ];


  useEffect(()=>{
    dispatch(getCategory())
    dispatch(getUser())
        dispatch(getTopWere())
    dispatch(getBottomWere())

  },[])
  return (
    <header className="w-full sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-neutral-200">
     {showPopup &&  <LoginPopup /> }
    
     {closeInput && <SearchInput  closeInput={()=>setCloseInput(false)}/> }


      <div className="w-full bg-black text-white text-center text-xs sm:text-sm py-2 tracking-wide">
        Free shipping on orders above ₹999
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 font-[Cormorant] ">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Swiper
              effect="cube"
              grabCursor={true}
              loop={true}
              autoplay={{
                delay: 700,
                disableOnInteraction: false,
              }}
              cubeEffect={{
                shadow: false,
                slideShadows: false,
                shadowOffset: 10,
                shadowScale: 0.8,
              }}
              modules={[EffectCube, Autoplay]}
              className="mySmallCube"
            >
              {["C", "H", "E", "O", "N"].map((item) => (
                <SwiperSlide
                  key={item}
                  className="!flex items-center justify-center bg-black text-white rounded-xl"
                >
                  <p className="text-xl font-bold">{item}</p>
                </SwiperSlide>
              ))}
            </Swiper>

            <div>
              <h1 className="text-xl font-bold tracking-[0.25em] text-black">
                CHEON
              </h1>
              <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
                Fashion Store
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-[Cormorant] ">
            {nav.map((item,index) => (
              <Link
                key={index}
                href={item.link}
                className="relative text-xl font-medium text-neutral-700 hover:text-black transition-all group"
              >
                {item.title}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-black transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="hidden md:flex items-center gap-5">
            <button onClick={()=>setCloseInput(true)}   className="text-xl hover:scale-110 transition">
              <FiSearch />
            </button>

            <button onClick={()=>{isAuthenticated ? route.push("/user"):  dispatch(toggle(true))}} className="text-xl hover:scale-110 transition">
              <FiUser />
            </button>

            <button className="relative text-xl hover:scale-110 transition" onClick={()=>{isAuthenticated ?route.push("/cart"):  dispatch(toggle(true))}} >
              <FiShoppingBag />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[10px] rounded-full flex items-center justify-center">
               {userData?.cart}
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-2xl text-black"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden bg-white border-t border-neutral-200 transition-all duration-300 ${
          open ? "max-h-[400px]" : "max-h-0"
        }`}
      >
        <nav className="px-5 py-5 flex flex-col gap-4">
          {nav.map((item,index) => (
            <Link
              key={index}
              href={item.link}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-neutral-700 hover:text-black border-b border-neutral-100 pb-3"
            >
              {item.title}
            </Link>
          ))}

          <div className="flex items-center gap-5 pt-3">
            <button onClick={()=>setCloseInput(true)} className="flex items-center gap-2 text-sm font-medium">
              <FiSearch /> Search
            </button>

            <button onClick={()=>{isAuthenticated ? (route.push("/user"),setOpen(!open)):  dispatch(toggle(true))}}  className="flex items-center gap-2 text-sm font-medium">
              <FiUser /> Account
            </button>

            <button onClick={()=>{isAuthenticated ?(route.push("/cart"),setOpen(!open)):  dispatch(toggle(true))}} className="flex items-center gap-2 text-sm font-medium">
              <FiShoppingBag /> Cart
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;