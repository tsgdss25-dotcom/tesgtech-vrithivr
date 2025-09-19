'use client';
// components/Header.js
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
// import { AnimatePresence } from 'framer-motion';
// import LoginModal from './components/LoginModal'; // Import the modal

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state
  const [isMontessoriOpen, setMontessoriOpen] = useState(false); // Montessori dropdown state
  const [isProgramsOpen, setProgramsOpen] = useState(false); // Programs dropdown state
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const [currentUser, setCurrentUser] = useState(null);
  // const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const dropdownRef = useRef(null); // Reference to the dropdown menu

  // Change header style when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMontessoriOpen(false);
        setProgramsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Close mobile menu when a link is clicked
  const closeMobileMenu = () => setIsOpen(false);

  // Function to close dropdowns after a link is clicked
  const closeDropdowns = () => {
    setMontessoriOpen(false);
    setProgramsOpen(false);
  };

  // const handleLoginSuccess = (user) => {
  //   setIsLoggedIn(true);
  //   setCurrentUser(user);
  //   setLoginModalOpen(false);
  // };

  // const handleLogout = () => {
  //   setIsLoggedIn(false);
  //   setCurrentUser(null);
  // };

  const logoUrl = '/images/School logo_redone.png'; // Logo URL

  return (
    <header
      className={`fixed top-0 left-0 w-full py-4 px-6 transition-all duration-300 ${scrolled ? 'bg-white text-grey-800 shadow-md' : 'bg-white shadow-lg text-gray-800'}`}
      style={{ zIndex: 9999 }}
    >
      <div className="max-w-8xl">
        <div className="flex justify-between items-center">
          {/* Logo or Title */}
          <Link
            href="/"
            className="flex items-center space-x-0 text-4xl font-bold"
            style={{
              fontFamily: 'logo-text-font',
              color: `${scrolled ? 'white' : 'brown'}`,
              textDecoration: 'none',
            }}
          >
            {/* Logo Image */}
            <Image src={logoUrl} alt="logo" width={80} height={80} />

            {/* Text Next to the Logo */}
            <div className="flex flex-col">
              <span className="text-red-600 font-bold">Vrithi Montessori School</span>
              {/* <span className="text-sm italic text-gray-500">House of children</span> Caption-style text */}
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-red-400">Home</Link>
            <Link href="/about" className="hover:text-red-400">About</Link>

            {/* Montessori Education Dropdown */}
            <div className="relative">
              <button
                className="flex items-center space-x-2 hover:text-red-400"
                onClick={() => setMontessoriOpen((prev) => !prev)}
              >
                <span>Montessori Education</span>
                <span>{isMontessoriOpen ? '▲' : '▼'}</span>
              </button>
              {/* Dropdown Menu */}
              {isMontessoriOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute left-0 mt-3 space-y-4 bg-white text-gray-600 shadow-lg rounded-lg w-[300px] z-10 px-4 py-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex flex-col space-y-2">
                      <Link
                        href="/montessori-benefits"
                        className="block text-gray-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Benefits of Montessori
                      </Link>
                      <Link
                        href="/montessori-materials"
                        className="block text-gray-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Montessori Materials
                      </Link>
                      <Link
                        href="/montessori-classrooms"
                        className="block text-gray-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Montessori Classrooms
                      </Link>
                      <Link
                        href="/montessori-teachers"
                        className="block text-gray-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Montessori Teachers
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Programs Dropdown */}
            <div className="relative">
              <button
                className="flex items-center space-x-2 hover:text-red-400"
                onClick={() => setProgramsOpen((prev) => !prev)}
              >
                <span>Programs</span>
                <span>{isProgramsOpen ? '▲' : '▼'}</span>
              </button>
              {/* Dropdown Menu */}
              {isProgramsOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute left-0 mt-3 space-y-4 bg-white shadow-lg rounded-lg w-[300px] px-4 py-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex flex-col space-y-2">
                      <Link
                        href="/program/primary"
                        className="block text-gray-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Primary Env - Prithvi
                      </Link>
                      <Link
                        href="/program/elementary"
                        className="block text-gray-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Elementary Env - Agni
                      </Link>
                      <Link
                        href="/program/sail"
                        className="block text-gray-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded-md"
                        onClick={closeDropdowns} // Close dropdown after clicking
                      >
                        Beyond Elementary - SAIL
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/career" className="hover:text-red-400">Career</Link>
            <Link href="/gallery" className="hover:text-red-400">Gallery</Link>
            <Link href="/admission" className="hover:text-red-400">Admission</Link>
            <Link href="/contact" className="hover:text-red-400">Contact</Link>

            {/* Login/Logout Button - Disabled for now */}
            {/* {isLoggedIn ? (
              <div className="flex items-center space-x-2">
                <span className="text-gray-700">Hi, {currentUser.name}</span>
                <button onClick={handleLogout} className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-sm font-semibold hover:bg-red-200 transition-colors">
                  Logout
                </button>
              </div>
            ) : (
              <button onClick={() => setLoginModalOpen(true)} className="bg-red-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-700 transition-colors">
                Login
              </button>
            )} */}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Links */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <Link href="/" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>Home</Link>
            <Link href="/about" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>About</Link>

            {/* Montessori Education Dropdown */}
            <div className="relative">
              <button
                className="block text-gray-800 hover:bg-gray-400 p-2"
                onClick={() => setMontessoriOpen((prev) => !prev)}
              >
                Montessori Education
              </button>
              {/* Dropdown Menu */}
              {isMontessoriOpen && (
                <div
                  ref={dropdownRef}
                  className="left-0 mt-2 space-y-2 bg-gradient-to-r from-gray-400 to-red-600 text-white shadow-lg rounded-lg w-[400px]"
                >
                  <Link
                    href="/montessori-benefits"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Benefits of Montessori
                  </Link>
                  <Link
                    href="/montessori-materials"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Montessori Materials
                  </Link>
                  <Link
                    href="/montessori-classrooms"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Montessori Classrooms
                  </Link>
                  <Link
                    href="/montessori-teachers"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Montessori Teachers
                  </Link>
                </div>
              )}
            </div>

            {/* Programs Dropdown */}
            <div className="relative">
              <button
                className="block text-gray-800 hover:bg-gray-400 p-2"
                onClick={() => setProgramsOpen((prev) => !prev)}
              >
                Programs
              </button>
              {/* Dropdown Menu */}
              {isProgramsOpen && (
                <div
                  ref={dropdownRef}
                  className="left-0 mt-2 space-y-2 bg-gradient-to-r from-red-400 to-red-600 text-white shadow-lg rounded-lg w-[300px]"
                >
                  <Link
                    href="/program/primary"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Primary Env - Prithvi
                  </Link>
                  <Link
                    href="/program/elementary"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Elementary Env - Agni
                  </Link>
                  <Link
                    href="/program/sail"
                    className="block text-white hover:bg-red-500 px-4 py-2 rounded-md"
                    onClick={() => { closeDropdowns(); closeMobileMenu(); }} // Close both menus
                  >
                    Beyond Elementary - SAIL
                  </Link>
                </div>
              )}
            </div>

            <Link href="/career" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>Career</Link>
            <Link href="/gallery" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>Gallery</Link>
            <Link href="/admission" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>Admission</Link>
            <Link href="/contact" className="block text-gray-800 hover:bg-gray-400 p-2" onClick={closeMobileMenu}>Contact</Link>

            {/* Mobile Login/Logout - Disabled for now */}
            {/* <div className="border-t border-gray-200 mt-4 pt-4">
              {isLoggedIn ? (
                <div className="flex items-center justify-between p-2">
                  <span className="text-gray-800 font-semibold">Hi, {currentUser.name}</span>
                  <button onClick={() => { handleLogout(); closeMobileMenu(); }} className="text-red-600 font-semibold">
                    Logout
                  </button>
                </div>
              ) : (
                <button onClick={() => { setLoginModalOpen(true); closeMobileMenu(); }} className="w-full text-left block text-gray-800 hover:bg-gray-400 p-2">
                  Login
                </button>
              )}
            </div> */}
          </div>
        )}
      </div>
      {/* <AnimatePresence>
        {isLoginModalOpen && <LoginModal onClose={() => setLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />}
      </AnimatePresence> */}
    </header>
  );
};

export default Header;
