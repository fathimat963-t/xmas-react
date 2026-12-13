import React from 'react'
import { Box, Typography } from '@mui/material'
import { FaTree, FaHeart, FaInstagram, FaFacebook, FaYoutube, FaGift } from 'react-icons/fa'

const Footer = () => {
  return (
    <Box className="bg-[#02160F] border-t-2 border-yellow-700 px-6 pt-14 pb-6">

      <Box className="max-w-7xl mx-auto">

        <Box className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

       
          <Box>
            <Box className="flex items-center justify-center md:justify-start gap-3 mb-5">
              <FaTree className="!text-yellow-400 !text-4xl" />
              <Typography variant="h5" className="!text-white !font-bold"
                sx={{ fontFamily: 'cursive' }}>
                Twinkle <span className="text-yellow-400">X'mas</span>
              </Typography>
            </Box>

            <Typography className="!text-gray-300 !leading-8">
              Welcome to a magical Christmas world filled with love,
              happiness, gifts and beautiful memories. 🎄
            </Typography>
          </Box>

        
          <Box>
            <Typography className="!text-yellow-400 !text-2xl !font-bold !mb-6">
              Quick Links
            </Typography>

            <Box className="flex flex-col gap-4">
              <a href="#home" className="text-gray-300 hover:text-yellow-400 transition">Home</a>
              <a href="#gallery" className="text-gray-300 hover:text-yellow-400 transition">Gallery</a>
              <a href="#about" className="text-gray-300 hover:text-yellow-400 transition">About</a>
              <a href="#countdown" className="text-gray-300 hover:text-yellow-400 transition">Countdown</a>
             
            </Box>
          </Box>

          <Box>
            <Typography className="!text-yellow-400 !text-2xl !font-bold !mb-6">
              Christmas Magic
            </Typography>

            <Typography className="!text-gray-300 !leading-8 !mb-5">
              May your days be filled with joy, your heart with love
              and your Christmas with magic! ❤️
            </Typography>

            <Box className="flex justify-center md:justify-start gap-5">
              <FaInstagram className="text-pink-400 text-3xl cursor-pointer hover:scale-125 transition" />
              <FaFacebook className="text-blue-400 text-3xl cursor-pointer hover:scale-125 transition" />
              <FaYoutube className="text-red-500 text-3xl cursor-pointer hover:scale-125 transition" />
              <FaGift className="text-yellow-400 text-3xl cursor-pointer hover:scale-125 transition" />
            </Box>
          </Box>

        </Box>

  
        <Box className="  border-yellow-800 mt-12 pt-6 text-center">

          <Typography className="text-center !text-gray-400 !text-sm">
            © 2026 Christmas Wonderland | All Rights Reserved
          </Typography>

          <Typography className=" !text-yellow-400 !mt-2">
            Made with <FaHeart className="inline text-red-500" /> Merry Christmas! 🎅
          </Typography>

        </Box>

      </Box>
    </Box>
  )
}

export default Footer