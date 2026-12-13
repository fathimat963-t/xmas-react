import React, { useState, useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import girl from '../assets/girl.jpeg'
import './Countdown.css'

const Countdown = () => {

  const calculateTime = () => {

    const christmasDate = new Date(2026, 11, 25, 0, 0, 0)
    const currentDate = new Date()
    const difference = christmasDate - currentDate

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      }
    }

    return {
      days: Math.ceil(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  }

  const [time, setTime] = useState(calculateTime)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const countdownItems = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds }
  ]

  return (
    <Box id="countdown" className="bg-[#031F16] py-20 px-6">

      <Box className="w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

        <Box className="text-center">

          <Typography
            variant="h3"
            className="!text-yellow-400 !font-bold !mb-4"
            sx={{ fontFamily: 'cursive' }}
          >
            Christmas Countdown 🎄
          </Typography>

          <Typography className="!text-white !text-lg !mb-6">
            The magic of Christmas is coming!
          </Typography>

          <Typography className="!text-yellow-400 !text-2xl !font-bold !mb-12">
            Only {time.days} Days Left for Christmas! 🎅
          </Typography>

          <Box className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {countdownItems.map((item, index) => (

              <Box
                key={index}
                className="bg-[#0A3D2B] border-2 border-yellow-600 rounded-2xl p-5 shadow-xl hover:-translate-y-2 transition duration-300"
              >

                <Typography
                  variant="h3"
                  className="!text-yellow-400 !font-bold"
                >
                  {String(item.value).padStart(2, '0')}
                </Typography>

                <Typography className="!text-white !text-lg !font-semibold !mt-3">
                  {item.label}
                </Typography>

              </Box>

            ))}

          </Box>

          <Typography
            className="!text-yellow-300 !mt-12 !text-xl"
            sx={{ fontFamily: 'cursive' }}
          >
            🎅 Make every moment magical! ✨
          </Typography>

        </Box>

     
        <Box className="flex justify-center items-center overflow-hidden">

          <img
            src={girl}
            alt="Christmas Girl and Santa Mailbox"
            className="w-full max-w-[550px] h-auto object-contain mix-blend-screen christmas-girl"
          />

        </Box>

      </Box>

    </Box>
  )
}

export default Countdown