// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import { Avatar, CircularProgress, Popover, TextField, Tooltip } from '@mui/material'
import { toast } from 'react-toastify'
import { useEffect, useState } from 'react'
import Image from '../../../services/imageService'
import GeminiService from '@/services/mail/GeminiService'
import { BotIcon } from 'lucide-react'
import CloseIcon from '@mui/icons-material/Close';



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
                // references: ''
            });
        }
    }, [open, isReply, isForward]);


    const [SaveDraftLoading, setSaveDraftLoading] = useState(false);
    const saveDraftFun = async () => {
        setSaveDraftLoading(true);
        const response = await SaveDraft()
        if (response.success === true) {
            setSaveDraftLoading(false);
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


    const [IsBotLoading, setIsBotLoading] = useState(false);
    const [query, setquery] = useState('');
    // console.log(query, "ss")
    const ai = async () => {
        setIsBotLoading(true)
        const response = await GeminiService.GetGemini(query);
        // console.log(response)

        if (response?.text) {
            setIsBotLoading(false)
            setCompose(prev => ({
                ...prev,
                message: response.text
            }));
            return;
        }
        setIsBotLoading(false)
    };


    const [aiOpen, setAiOpen] = useState(false);

    const handleCloseAi = () => {
        setAiOpen(false);

    };

    const handleClickAi = (event) => {
        setAiOpen(true);
    };




    return (
        <Dialog
            onClose={handleClose}
            aria-labelledby='customized-dialog-title'
            open={open}
            // fullWidth
            closeAfterTransition={false}
            fullWidth
            maxWidth={false} // Disable default MUI width constraints
            PaperProps={{
                sx: {
                    overflow: 'visible',
                    width: '900px', // or '1000px', '80vw', etc.
                    maxWidth: '90vw', // optional: limit it responsively
                }
            }}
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
                        rows={8}
                    />






                    {aiOpen && (
                        <>
                            <TextField
                                className='m-2 mt-4'

                                label='Ai'
                                name="query"
                                onChange={(e) => setquery(e.target.value)}
                                fullWidth
                                multiline
                                rows={2}
                            />
                            <div className='flex items-center'>
                                <Tooltip title="Click To Generate">

                                    <Button variant='tonal' className='mx-2' size='small' onClick={ai} startIcon={IsBotLoading && <CircularProgress size={18} color='inherit' />} disabled={IsBotLoading}>Generate</Button>
                                </Tooltip>

                                <Tooltip title="Close Ai">

                                    < CloseIcon className='cursor-pointer' onClick={handleCloseAi} />
                                </Tooltip>
                            </div>
                        </>
                    )}





                    <div className='flex justify-end mx-2'>

                        <Tooltip title="Use Ai To Write Messages?">

                            <BotIcon className='cursor-pointer' onClick={handleClickAi} />

                        </Tooltip>

                    </div>



                    <div className='m-2 flex flex-col border-2 rounded p-2'>

                        <label htmlFor='attachment'>Attachments:</label>
                        <Tooltip title="Please Attach Pdf or Images">

                            <input
                                type='file'
                                id='attachment'
                                name='attachments'
                                className='my-2'
                                multiple
                                onChange={handleFileChange}
                            />
                        </Tooltip>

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
                    <Tooltip title="Click To Save As Draft">

                        <Button variant='contained' onClick={saveDraftFun} startIcon={(SaveDraftLoading) && <CircularProgress size={18} color='inherit' />} disabled={SaveDraftLoading} >
                            Save As Draft
                        </Button>
                    </Tooltip>
                </div>
                <div className='flex flex-wrap mt-2'>
                    <Tooltip title="Click To Send">

                        <Button
                            onClick={handleSubmit}
                            variant='contained'
                            disabled={loading}
                            startIcon={loading && <CircularProgress size={18} color='inherit' />}
                        >
                            {loading ? 'Sending...' : 'Send'}
                        </Button>
                    </Tooltip>

                    {/* 
                    <Tooltip title="Close?">

                        <Button onClick={handleClose} variant='tonal' color='secondary'>
                            Close
                        </Button>
                    </Tooltip> */}

                    {/* <Button onClick={handleSubmit} variant='contained'>
                        Send
                    </Button> */}

                </div>
            </DialogActions>
        </Dialog >
    )
}
