'use client'

import { useRef, useState } from 'react'
import {
  Button,
  Box,
  Typography,
  Popper,
  Fade,
  Paper,
  ClickAwayListener,
  MenuList
} from '@mui/material'
import { useSettings } from '@/@core/hooks/useSettings'
import { FingerprintIcon } from 'lucide-react'
import punchService from '@/services/attendance/punchInOut.service'

const PunchInOut = () => {
  const [punchInTime, setPunchInTime] = useState('')
  const [punchOutTime, setPunchOutTime] = useState('')
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)

  const anchorRef = useRef(null)
  const { settings } = useSettings()

  // Format time for display
  const formatTime = isoString => {
    const date = new Date(isoString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    let hours = date.getHours()
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const ampm = hours >= 12 ? 'PM' : 'AM'
    hours = hours % 12
    hours = hours ? hours : 12
    const formattedHours = String(hours).padStart(2, '0')
    return `${day}-${month}-${year} ${formattedHours}:${minutes} ${ampm}`
  }

  // Handle punch
  const handlePunch = async type => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported in this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      async pos => {
        const lat = pos.coords.latitude?.toFixed(6)
        const lng = pos.coords.longitude?.toFixed(6)

        if (!lat || !lng) {
          setError('Unable to fetch current location.')
          return
        }

        const time = new Date().toISOString()

        try {
          const payload = { type, time, latitude: Number(lat), longitude: Number(lng) }
          const response = await punchService.punchIn(payload)

          if (type === 'in') {
            setPunchInTime(formatTime(time))
            setPunchOutTime('') // reset for next cycle
          } else {
            setPunchOutTime(formatTime(time))
            setPunchInTime('') // reset punch in
          }

          setError('')
        } catch {
          setError('Failed to punch. Please try again.')
        }
      },
      () => setError('Please allow location access.')
    )
  }

  const handleDropdownOpen = () => setOpen(prev => !prev)
  const handleDropdownClose = event => {
    if (anchorRef.current && anchorRef.current.contains(event?.target)) return
    setOpen(false)
  }

  return (
    <>
      <Button ref={anchorRef} onClick={handleDropdownOpen} variant='contained'>
        <FingerprintIcon />
      </Button>

      <Popper
        open={open}
        transition
        disablePortal
        placement='bottom-end'
        anchorEl={anchorRef.current}
        className='min-is-[220px] !mbs-3 z-[1]'
      >
        {({ TransitionProps, placement }) => (
          <Fade
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top'
            }}
          >
            <Paper
              className={settings.skin === 'bordered' ? 'border shadow-none' : 'shadow-lg'}
            >
              <ClickAwayListener onClickAway={e => handleDropdownClose(e)}>
                <MenuList>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 3,
                      p: 2
                    }}
                  >
                    <Typography variant='h5'>Attendance</Typography>

                    <Button
                      variant='contained'
                      color='primary'
                      onClick={() => handlePunch('in')}
                      disabled={!!punchInTime}
                    >
                      Punch In {punchInTime && `(${punchInTime})`}
                    </Button>

                    <Button
                      variant='contained'
                      color='secondary'
                      onClick={() => handlePunch('out')}
                      disabled={!!punchOutTime}
                      sx={{ mt: 2 }}
                    >
                      Punch Out {punchOutTime && `(${punchOutTime})`}
                    </Button>

                    {error && (
                      <Typography variant='body2' color='error' sx={{ mt: 2 }}>
                        {error}
                      </Typography>
                    )}
                  </Box>
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Fade>
        )}
      </Popper>
    </>
  )
}

export default PunchInOut
