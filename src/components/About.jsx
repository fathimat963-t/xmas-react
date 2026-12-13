import React from 'react'
import { Box, Typography } from '@mui/material'
import { FaGift, FaHeart, FaSnowflake } from 'react-icons/fa'

import mail from '../assets/mail.jpeg'

const About = () => {
  return (
    <Box id="about" className="bg-[#031F16] py-20 px-6">

      <Box className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

     
        <Box className="text-center">

          <Typography
            variant="h3"
            className="!text-yellow-400 !font-bold !mb-5"
            sx={{ fontFamily: 'cursive' }}
          >
            About Christmas 🎄
          </Typography>

          <Typography className="!text-gray-300 !text-lg !leading-8 !mb-10">
            Christmas is a beautiful festival celebrated on December 25th.
            It is a season of love, joy, peace and happiness.
            People decorate Christmas trees, exchange gifts,
            sing carols and spend wonderful moments with family and friends.
            Christmas reminds us to share kindness and spread happiness.
          </Typography>

          <Box className="flex flex-col gap-5">

            <Box className="bg-[#0A3D2B] border border-yellow-600 rounded-2xl p-6 text-center hover:-translate-y-2 transition duration-300">
              <FaGift className="!text-yellow-400 !text-4xl mx-auto mb-3" />
              <Typography className="!text-yellow-400 !text-xl !font-bold !mb-2">
                Gift of Giving
              </Typography>
              <Typography className="!text-white">
                Share beautiful gifts and happiness with your loved ones.
              </Typography>
            </Box>

            <Box className="bg-[#0A3D2B] border border-yellow-600 rounded-2xl p-6 text-center hover:-translate-y-2 transition duration-300">
              <FaHeart className="!text-red-400 !text-4xl mx-auto mb-3" />
              <Typography className="!text-yellow-400 !text-xl !font-bold !mb-2">
                Love & Joy
              </Typography>
              <Typography className="!text-white">
                Celebrate the season with love, kindness and joyful memories.
              </Typography>
            </Box>

            <Box className="bg-[#0A3D2B] border border-yellow-600 rounded-2xl p-6 text-center hover:-translate-y-2 transition duration-300">
              <FaSnowflake className="!text-blue-300 !text-4xl mx-auto mb-3" />
              <Typography className="!text-yellow-400 !text-xl !font-bold !mb-2">
                Winter Magic
              </Typography>
              <Typography className="!text-white">
                Enjoy beautiful decorations, sparkling lights and Christmas magic.
              </Typography>
            </Box>

          </Box>
        </Box>

   
        <Box className="flex  justify-center items-center mt-9">
          <img
            src={mail}
            alt="Christmas Santa Mailbox"
            className="w-full max-w-[500px] h-auto object-contain mix-blend-screen "
          />
        </Box>

      </Box>
    </Box>
  )
}

export default About