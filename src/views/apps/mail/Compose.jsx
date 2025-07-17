// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { Avatar, CircularProgress, Popover, TextField, Tooltip } from '@mui/material'
import { toast } from 'react-toastify'
import { useEffect, useState } from 'react'
import Image from '../../../services/imageService'
import GeminiService from '@/services/mail/GeminiService'
import { BotIcon } from 'lucide-react'

export const ComposeModal = ({ isForward, open, handleClose, SendMail, Compose, setCompose, ChangeFun, SaveDraft, isReply }) => {
    const [formErrors, setFormErrors] = useState({})
    const [loading, setLoading] = useState(false);


    // const handleSubmit = async () => {
    //     const response = await SendMail()
    //     if (response.success === true) {
    //         handleClose()
    //         toast.success(response?.message || 'Email Sent')
    //     }
    // }

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await SendMail();
            if (response.success === true) {
                toast.success(response?.message || 'Email Sent');
                handleClose();
            } else {
                toast.error(response?.message || 'Failed to send email');
            }
        } catch (error) {
            console.error(error);
            toast.error('Something went wrong');
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (open && !isReply && !isForward) {
            setCompose({
                attachments: [],
                to: '',
                subject: '',
                inReplyTo: '',
                references: ''
            });
        }
    }, [open, isReply, isForward]);



    const saveDraftFun = async () => {
        const response = await SaveDraft()
        if (response.success === true) {
            toast.success(response?.message)
            handleClose()
        }
    }

    const [filename, setfilename] = useState('')
    console.log(filename)
    const handleFileChange = async (e) => {
        const { files } = e.target;
        const uploaded = [];

        for (const file of files) {
            const result = await Image.uploadImage({ image: file });
            if (result?.data?.url) {
                uploaded.push({
                    url: result.data.url,
                    filename: file.name
                });
            }
        }

        setCompose((prev) => ({
            ...prev,
            attachments: [...(prev.attachments || []), ...uploaded]
        }));

        if (formErrors.attachments) {
            setFormErrors((prev) => ({ ...prev, attachments: '' }));
        }
    };

    const handleRemoveAttachment = (url) => {
        setCompose((prev) => ({
            ...prev,
            attachments: prev.attachments.filter((item) => item.url !== url)
        }));
    };


    const [query, setquery] = useState('');
    console.log(query, "ss")
    const ai = async () => {
        const response = await GeminiService.GetGemini(query);
        console.log(response)
        setCompose(prev => ({
            ...prev,
            message: response
        }));
    };

    const [anchorEl, setAnchorEl] = useState(null);
    const [aiOpen, setAiOpen] = useState(false);

    const handleCloseAi = () => {
        setAiOpen(false);
        setAnchorEl(null);
    };

    const handleClickAi = (event) => {
        setAnchorEl(event.currentTarget);
        setAiOpen(true);
    };
    return (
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
                    {(isReply) && "Reply Email"}
                    {(isForward) && "Forward Email"}
                    {(!isReply && !isForward) && " Compose Email"}
                </Typography>
                <DialogCloseButton onClick={handleClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>

            <DialogContent>
                <div>


                    {/*  */}


                    <Popover
                        open={aiOpen}
                        anchorEl={anchorEl}
                        onClose={handleCloseAi}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                    >
                        <div className='flex '>

                            <input type="text" className='w-96 p-5 m-2' name="query" onChange={(e) => setquery(e.target.value)} />
                            <Button variant='tonal' size='small' onClick={ai}>Generate</Button>
                        </div>
                    </Popover>



                    <TextField
                        id='to'
                        label='To:'
                        name='to'
                        value={Compose?.to || ''}

                        className='m-2'
                        onChange={ChangeFun}
                        fullWidth
                        variant='standard'
                        disabled={isReply}
                    />

                    <TextField
                        className='m-2'
                        id='subject'
                        label='Subject:'
                        value={Compose?.subject || ''}
                        onChange={ChangeFun}
                        name='subject'
                        fullWidth
                        variant='standard'
                    />

                    <TextField
                        className='m-2 mt-4'
                        id='message'
                        label='Message:'
                        name='message'
                        value={Compose?.message || ''}
                        onChange={ChangeFun}
                        fullWidth
                        multiline
                        rows={4}
                    />

                    <div className='flex justify-end mx-2'>

                        <Tooltip title="Use Ai To Write Messages?">

                            <BotIcon onClick={handleClickAi} />

                        </Tooltip>

                    </div>



                    <div className='m-2 flex flex-col border-2 rounded p-2'>
                        <label htmlFor='attachment'>Attachments:</label>
                        <input
                            type='file'
                            id='attachment'
                            name='attachments'
                            className='my-2'
                            multiple
                            onChange={handleFileChange}
                        />

                        {/* Preview uploaded files */}
                        {Array.isArray(Compose?.attachments) && Compose.attachments.length > 0 && (
                            <ul className="text-sm text-gray-700 pl-0">
                                {Compose.attachments.map((attachment, index) => (
                                    <li key={index} className="flex items-center gap-3 my-2">
                                        <Avatar
                                            src={attachment.url}
                                            alt={`attachment-${index}`}
                                            sx={{ width: 48, height: 48 }}
                                        />
                                        <span className="truncate max-w-xs">{attachment?.filename}</span>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="error"
                                            onClick={() => handleRemoveAttachment(attachment.url)}
                                        >
                                            Remove
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        )}

                    </div>
                </div>
            </DialogContent>

            <DialogActions className='flex justify-between items-center flex-wrap'>
                <div>
                    <Button variant='contained' onClick={saveDraftFun}>
                        Save As Draft
                    </Button>
                </div>
                <div className='flex flex-wrap mt-2'>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                    {/* <Button onClick={handleSubmit} variant='contained'>
                        Send
                    </Button> */}

                    <Button
                        onClick={handleSubmit}
                        variant='contained'
                        disabled={loading}
                        startIcon={loading && <CircularProgress size={18} color='inherit' />}
                    >
                        {loading ? 'Sending...' : 'Send'}
                    </Button>
                </div>
            </DialogActions>
        </Dialog>
    )
}
