'use client'

import { useEffect, useState } from 'react'
import {
    Button,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Box,
    Card,
    CardHeader,
    InputAdornment,
    Dialog,
    DialogContent,
    DialogTitle
} from '@mui/material'
import Pagination from '@mui/material/Pagination'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import predefinedService from '@/services/custmore-care-ticket/predefinedService'
import { toast } from 'react-toastify'
import EditPreDefine from '@/components/dialogs/preDefineDialogs/EditPreDefine'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'

export default function PredefinedReplyPage() {
    const router = useRouter()

    const { hasPermission } = useAuth()

    const [search, setSearch] = useState('')
    const [replies, setReplies] = useState([])
    const [page, setPage] = useState(1)
    const [openPreDefine, setOpenPreDefine] = useState(false)
    const [entries, setEntries] = useState(5)
    const [data, setData] = useState(null)

    const fetchReplies = async () => {
        try {
            const data = await predefinedService.getReplies()
            const normalized = Array.isArray(data) ? data : Array.isArray(data?.data) ? data.data : []
            setReplies(normalized)
        } catch (error) {
            console.error('Failed to fetch replies:', error.message)
        }
    }

    useEffect(() => {
        fetchReplies()
    }, [])

    const handlePageChange = (event, value) => {
        setPage(value)
    }

    const handleAdd = () => {
        router.push('/en/apps/custmore-tickets/pre-definend')
    }

    const handleEntriesChange = event => {
        setEntries(Number(event.target.value))
        setPage(1)
    }

    const handleDelete = async id => {
        if (!id) {
            toast.error('Invalid ID for deletion')
            return
        }

        try {
            const res = await predefinedService.deleteReply(id)
            toast.success(res.message || 'Reply deleted successfully')

            const updatedReplies = replies.filter(reply => reply._id !== id)
            setReplies(updatedReplies)

            const filtered = search.trim()
                ? updatedReplies.filter(reply => (reply.name || '').toLowerCase().includes(search.toLowerCase()))
                : updatedReplies

            const newPageCount = Math.ceil(filtered.length / entries)
            if (page > newPageCount && newPageCount > 0) {
                setPage(newPageCount)
            } else if (newPageCount === 0) {
                setPage(1)
            }
        } catch (error) {
            console.error('Delete error:', error)
            const errorMsg = error.response?.data?.message || error.message || 'Failed to delete reply'
            toast.error(errorMsg)
        }
    }

    const handleEdit = reply => {
        setData(reply)
        setOpenPreDefine(true)
    }

    // Filter and sort replies safely by createdAt (newest first)
    const filteredReplies = (
        search.trim() ? replies.filter(reply => (reply.name || '').toLowerCase().includes(search.toLowerCase())) : replies
    ).sort((a, b) => {
        const dateA = new Date(a.createdAt)
        const dateB = new Date(b.createdAt)

        const timeA = isNaN(dateA.getTime()) ? 0 : dateA.getTime()
        const timeB = isNaN(dateB.getTime()) ? 0 : dateB.getTime()

        // Show newest first (descending order)
        return timeB - timeA
    })

    const paginatedReplies = filteredReplies.slice((page - 1) * entries, page * entries)

    const pageCount = Math.ceil(filteredReplies.length / entries) || 1

    return (
        <Card className='shadow-none'>
            <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
                <div className='flex gap-2 mt-6' style={{ borderBottom: '1px solid #e0e0e0', paddingBottom: '20px' }}>
                    <CardHeader className='py-2' title='Predefined Reply' />
                    <TextField
                        sx={{ marginLeft: 'auto', marginRight: '5px', padding: '3px' }}
                        size='small'
                        placeholder='Search'
                        value={search}
                        onChange={e => {
                            setSearch(e.target.value)
                            setPage(1)
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <Search />
                                </InputAdornment>
                            )
                        }}
                    />
                    <Button onClick={handleAdd} variant='contained' size='small'>
                        NEW PREDEFINED REPLY
                    </Button>
                </div>

                <Table>
                    <TableHead>
                        <TableRow size='small' sx={{ '& td, & th': { padding: '15px 10px', fontSize: '14px' } }}>
                            <TableCell>PREDIFINED REPLY NAME</TableCell>
                            <TableCell align='right' style={{ paddingRight: 44 }}>
                                ACTIONS
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedReplies.length > 0 ? (
                            paginatedReplies.map(reply => (
                                <TableRow key={reply._id} size='small' sx={{ '& td, & th': { padding: '8px 12px', fontSize: '14px' } }}>
                                    <TableCell>{reply.name}</TableCell>
                                    <TableCell align='right'>
                                        {hasPermission('support_system_predefined_reply:edit') && (
                                            <Button size='small' onClick={() => handleEdit(reply)}>
                                                <i className='tabler-edit' />
                                            </Button>
                                        )}
                                        {hasPermission('support_system_predefined_reply:delete') && (
                                            <Button size='small' color='error' onClick={() => handleDelete(reply._id)}>
                                                <i className='tabler-trash' />
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={2} align='center'>
                                    No replies found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box display='flex' justifyContent='end' mt={4}>
                <Pagination count={pageCount} page={page} onChange={handlePageChange} color='primary' />
            </Box>

            <Dialog open={openPreDefine} maxWidth='sm' scroll='body' sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}>
                <DialogCloseButton onClick={() => setOpenPreDefine(false)} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
                <DialogTitle variant='h4' sx={{ paddingBottom: 0 }} className='ml-2'>
                    Edit Predefined Reply
                </DialogTitle>

                <DialogContent>
                    <EditPreDefine data={data} setOpenPreDefine={setOpenPreDefine} fetchReplies={fetchReplies} />
                </DialogContent>
            </Dialog>
        </Card>
    )
}
