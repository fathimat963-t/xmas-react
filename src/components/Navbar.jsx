import React, { useRef, useState, useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import { FaTree, FaVolumeUp, FaVolumeMute } from 'react-icons/fa'

import christmasSong from '../assets/jingbells.mp3'

const Navbar = () => {

  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current

    const playMusic = () => {
      const savedTime = localStorage.getItem('songTime')

      if (savedTime) {
        audio.currentTime = Number(savedTime)
      }

      audio.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }

    audio.addEventListener('loadedmetadata', playMusic)

    return () => {
      audio.removeEventListener('loadedmetadata', playMusic)
    }
  }, [])

  const savePosition = () => {
    localStorage.setItem('songTime', audioRef.current.currentTime)
  }

  const toggleSong = async () => {
    const audio = audioRef.current

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <Box className="bg-[#031F16] text-white flex flex-col md:flex-row justify-between items-center px-12 md:px-16 py-8 gap-5 mx-5 my-7 border-4 border-yellow-500 rounded-2xl">

      <Box className="flex items-center gap-4">
        <FaTree className="!text-yellow-400 !text-5xl" />

        <Typography variant="h5"
          className="!font-bold !text-white !text-2xl md:!text-3xl"
          sx={{ fontFamily: 'cursive' }}>
          Twinkle <span className="text-yellow-400">X'mas✨</span>
        </Typography>
      </Box>

      <Box className="flex flex-wrap justify-center items-center gap-4 md:gap-6">

        <a href="#home" className="bg-green-800 border-green-900 rounded-xl border-4 px-7 py-3 text-lg hover:text-yellow-400 transition">Home</a>

        <a href="#gallery" className="bg-green-800 border-green-900 rounded-xl border-4 px-7 py-3 text-lg hover:text-yellow-400 transition">Gallery</a>

        <a href="#about" className="bg-green-800 border-green-900 rounded-xl border-4 px-7 py-3 text-lg hover:text-yellow-400 transition">About</a>

        <button onClick={toggleSong}
          className="bg-yellow-500 text-green-950 p-4 rounded-full text-2xl hover:bg-yellow-400 transition shadow-lg">
          {playing ? <FaVolumeUp /> : <FaVolumeMute />}
        </button>

      </Box>

      <audio
        ref={audioRef}
        src={christmasSong}
        autoPlay
        loop
        onTimeUpdate={savePosition}
      />

    </Box>
  )
}

export default Navbar