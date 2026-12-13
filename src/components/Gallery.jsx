import React from 'react'
import { Box, Typography } from '@mui/material'

import gifts from '../assets/gifts.jpg'
import ball from '../assets/ball.jpg'
import House from '../assets/house.jpg'
import pappy from '../assets/download (3).jpg'
import cookies from "../assets/cookies.jpg"
import star from "../assets/star.jpg"
import light from "../assets/light.jpg"
import wreath from "../assets/wreath.jpg"
import stockings from "../assets/stockings.jpg"
import teddy from "../assets/teddy.jpg"
const Gallery = () => {

  const images = [
    {
      image: gifts,
      title: 'Christmas Gifts',
      description: 'Beautiful Christmas gifts and decorations'
    },
    {
      image: ball,
      title: 'Christmas Ball',
      description: 'Beautiful Christmas decorations'
    },
    {
      image: cookies,
      title: 'Cookies',
      description: 'Sweet Christmas celebrations'
    },
    {
      image: pappy,
      title: 'Snowy',
      description: 'The Magical christmas Snowman'
    },
    {
      image: House,
      title: 'Christmas House',
      description: 'Sweet Christmas celebrations'
    },
     {
     image: star,
title: 'Christmas Star',
description: 'A shining star that brightens the Christmas night'
    }, {
     image: light,
title: 'Christmas Lights',
description: 'Bright and beautiful lights that sparkle during Christmas'
    },
    {
      image: wreath,
title: 'Christmas Wreath',
description: 'A beautiful festive wreath to welcome the Christmas season'
    },
      {
    image: stockings,
title: 'Christmas Stockings',
description: 'Festive stockings filled with Christmas surprises and gifts'
    }
    ,
      {
     image: teddy,
title: 'Christmas Teddy Bear',
description: 'A cute teddy bear bringing joy to the Christmas season'
    }
  ]

  return (
    <Box id="gallery" className="bg-[#052C1D] py-20 px-6 w-full">

      <Typography
        variant="h3"
        className="!text-center !font-bold !text-yellow-400 !mb-3"
        sx={{ fontFamily: 'cursive' }}
      >
        Christmas Gallery 🎄
      </Typography>

      <Typography className="!text-center !text-white !mb-12">
        Explore the magic of Christmas
      </Typography>

      <Box className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">

        {images.map((item, index) => (

          <Box
            key={index}
            className="w-full min-w-0 bg-[#0A3D2B] rounded-2xl overflow-hidden border border-yellow-700 shadow-xl hover:-translate-y-3 transition duration-300"
          >

            <Box className="w-full h-64">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </Box>

            <Box className="text-center p-4">

              <Typography
                variant="h6"
                className="!text-yellow-400 !font-bold !mb-2"
              >
                {item.title}
              </Typography>

              <Typography className="!text-white !text-sm">
                {item.description}
              </Typography>

            </Box>

          </Box>

        ))}

      </Box>

    </Box>
  )
}

export default Gallery
