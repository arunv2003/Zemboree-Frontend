// React Imports


// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { TextField } from '@mui/material'

export const Compose = ({ open, handleClose }) => {


    return (
        <>

            <Dialog
                onClose={handleClose}
                aria-labelledby='customized-dialog-title'
                open={open}
                fullWidth
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Compose Email
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <div>

                        <TextField id="standard-basic"
                            label="To:"
                            className='m-2'
                            fullWidth
                            variant="standard"
                        />


                        <TextField
                            className='m-2'
                            id="standard-basic"
                            label="Subject:"
                            fullWidth
                            variant="standard"
                        />

                        <TextField
                            className='m-2 mt-4'
                            id='outlined-basic'
                            label='Message:'
                            fullWidth
                            multiline
                            rows={4}
                        />

                        <div className='m-2 flex items-center border-2 rounded p-2 w-fit'>
                            <label htmlFor="attachment">Attachment:</label>
                            <input type="file" className='mx-2' id='attachment' />
                        </div>

                    </div>

                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                    <Button onClick={handleClose} variant='contained'>
                        Send
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

// export default Compose
