'use client'

import { useRef, useState } from 'react'
import { Button, Box, Typography, Badge, Popper, Fade, Paper, ClickAwayListener, MenuList, styled } from '@mui/material'
import { useSettings } from '@/@core/hooks/useSettings'



const PunchInOut = () => {
  const [punchInTime, setPunchInTime] = useState('')
  const [punchOutTime, setPunchOutTime] = useState('')

  const handlePunch = type => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    if (type === 'in') setPunchInTime(now)
    else setPunchOutTime(now)
  }

  const [open, setOpen] = useState(false)

  // Refs
  const anchorRef = useRef(null)
  const { settings } = useSettings()

  const handleDropdownOpen = () => {
    !open ? setOpen(true) : setOpen(false)
  }

  const handleDropdownClose = (event, url) => {
    if (anchorRef.current && anchorRef.current.contains(event?.target)) {
      return
    }

    setOpen(false)
  }

  return (
    <>
      <Button ref={anchorRef} onClick={handleDropdownOpen} className='cursor-pointer ' variant='contained'>
        Attendance
      </Button>
      {/* </Badge> */}
      <Popper
        open={open}
        transition
        disablePortal
        placement='bottom-end'
        anchorEl={anchorRef.current}
        className=' min-is-[220px] !mbs-3 z-[1]'
      >
        {({ TransitionProps, placement }) => (
          <Fade
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-end' ? 'right top' : 'left top'
            }}
          >
            <Paper className={settings.skin === 'bordered' ? 'border shadow-none' : 'shadow-lg'}>
              <ClickAwayListener onClickAway={e => handleDropdownClose(e)}>
                <MenuList>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                    <Typography variant='h5'>Attendance</Typography>

                    <Button
                      variant='contained'
                      color='primary'
                      onClick={() => handlePunch('in')}
                      // disabled={!!punchInTime}
                    >
                      Punch In {punchInTime && `(${punchInTime})`}
                    </Button>

                    <Button
                      variant='contained'
                      color='secondary'
                      onClick={() => handlePunch('out')}
                      // disabled={!punchInTime || !!punchOutTime}
                    >
                      Punch Out {punchOutTime && `(${punchOutTime})`}
                    </Button>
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
