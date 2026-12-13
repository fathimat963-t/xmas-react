
import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import './GiftBox.css'

const GiftBox = () => {

  const [open, setOpen] = useState(false)

  const balloons = [
    '🎈', '🎈', '🎈', '🎈',
    '🎈', '🎈', '🎈', '🎈',
    '🎈', '🎈', '🎈', '🎈'
  ]

  return (
    <Box className="bg-[#031F16] py-20 text-center overflow-hidden m-2">

  
      {open && (
        <Box className="balloon-screen">
          {balloons.map((balloon, index) => (
            <span
              key={index}
              className="balloon"
              style={{
                left: `${index * 8.5}%`,
                animationDelay: `${index * 0.3}s`
              }}
            >
              {balloon}
            </span>
          ))}
        </Box>
      )}

      <Typography
        variant="h3"
        className="!text-yellow-400 !font-bold !mt-9"
        sx={{ fontFamily: 'cursive' }}
      >
        A Special Christmas Gift 🎄
      </Typography>

      <Typography className="!text-white !mb-16">
        Click the gift box to open your surprise!
      </Typography>

      <Box className="gift-container">

    
        <Box className={`sweets ${open ? 'show-sweets' : ''}`}>
          <span className="sweet sweet1">🍭</span>
          <span className="sweet sweet2">🍬</span>
          <span className="sweet sweet3">🍫</span>
          <span className="sweet sweet4">🍬</span>
          <span className="sweet sweet5">🍭</span>
          <span className="sweet sweet6">🍫</span>
          <span className="sweet sweet7">🍬</span>
        </Box>

        {/* Gift Lid */}
        <Box className={`gift-lid ${open ? 'lid-open' : ''}`}>
          <Box className="gift-ribbon"></Box>
          <Box className="gift-bow">🎀</Box>
        </Box>

  
        <Box
          className="gift-box"
          onClick={() => setOpen(!open)}
        >
          <Box className="gift-ribbon-vertical"></Box>
          <Box className="gift-ribbon-horizontal"></Box>
        </Box>

      </Box>

      <Typography className="!text-yellow-300 !text-xl !mt-16">
        {open
          ? '🎅 Merry Christmas! Enjoy your sweets! 🎄'
          : '🎁 Open Your Gift'}
      </Typography>

      <button
        onClick={() => setOpen(!open)}
        className="mt-6 bg-yellow-500 text-green-950 font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition"
      >
        {open ? 'Close Gift 🎁' : 'Open Gift 🎄'}
      </button>

    </Box>
  )
}

export default GiftBox
