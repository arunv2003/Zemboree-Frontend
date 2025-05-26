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
    Typography,
    FormControl,
    MenuItem,
    Select
} from '@mui/material'
import Pagination from '@mui/material/Pagination'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import predefinedService from "@/services/custmore-care-ticket/predefinedService"
import { toast } from 'react-toastify'

export default function PredefinedReplyPage() {
    const router = useRouter()

    const [search, setSearch] = useState('')
    const [replies, setReplies] = useState([])
    const [page, setPage] = useState(1)
    const [entries, setEntries] = useState(5) // default entries per page

    // Fetch replies from service
    const fetchReplies = async () => {
        try {
            const data = await predefinedService.getReplies()
            const normalized = Array.isArray(data)
                ? data
                : Array.isArray(data?.data)
                    ? data.data
                    : []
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

    const handleEntriesChange = (event) => {
        setEntries(event.target.value)
        setPage(1)
    }

    const handleDelete = async (id) => {
        if (!id) {
            toast.error('Invalid ID for deletion')
            return
        }

        try {
            const res = await predefinedService.deleteReply(id)
            toast.success(res.message || 'Reply deleted successfully')

            // Refetch the list after deletion
            await fetchReplies()

            // Optional: reset page to 1 if current page is beyond total pages
            const filteredRepliesCount = search
                ? replies.filter(reply =>
                    (reply.name || '').toLowerCase().includes(search.toLowerCase())
                ).length
                : replies.length

            const newPageCount = Math.ceil(filteredRepliesCount / entries)
            if (page > newPageCount && newPageCount > 0) {
                setPage(newPageCount)
            } else if (newPageCount === 0) {
                setPage(1)
            }

        } catch (error) {
            console.error('Delete error:', error)

            const errorMsg =
                error.response?.data?.message ||
                error.message ||
                'Failed to delete reply'

            toast.error(errorMsg)
        }
    }

    const handleEdit = (reply) => {
        console.log('Edit reply:', reply)
        // router.push(`/edit-page/${reply._id}`) if needed
    }

    // Filtering based on search input
    const filteredReplies = Array.isArray(replies)
        ? search.trim()
            ? replies.filter(reply =>
                (reply.name || '').toLowerCase().includes(search.toLowerCase())
            )
            : replies
        : []

    // Pagination
    const paginatedReplies = filteredReplies.slice(
        (page - 1) * entries,
        page * entries
    )

    const pageCount = Math.ceil(filteredReplies.length / entries) || 1

    return (
        <Card className='shadow-none' elevation={0}>
            <CardHeader className='py-2' title='Predefined Reply' />

            <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
                <Box
                    display='flex'
                    justifyContent='space-between'
                    alignItems='center'
                    className='p-2'
                    sx={{ borderBottom: '1px solid #e0e0e0', my: 2 }}
                >
                    <Button onClick={handleAdd} variant='contained'>
                        NEW PREDEFINED REPLY
                    </Button>
                </Box>

                <div className='flex gap-2 mt-2 mb-4 ml-4'>
                    <Typography variant='body1'>Show</Typography>
                    <FormControl sx={{ marginLeft: 1, minWidth: 60 }}>
                        <Select
                            className='h-12'
                            value={entries}
                            onChange={handleEntriesChange}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Entries per page' }}
                        >
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={20}>20</MenuItem>
                        </Select>
                    </FormControl>
                    <Typography variant='body1'>entries</Typography>

                    <TextField
                        sx={{ marginLeft: 'auto', marginRight: '20px' }}
                        size='small'
                        placeholder='Search'
                        value={search}
                        onChange={e => {
                            setSearch(e.target.value)
                            setPage(1) // reset page on search
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <Search />
                                </InputAdornment>
                            )
                        }}
                    />
                </div>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Predefined Reply Name</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedReplies.length > 0 ? (
                            paginatedReplies.map(reply => (
                                <TableRow key={reply._id}>
                                    <TableCell>{reply.name}</TableCell>
                                    <TableCell>
                                        <Button size='small' onClick={() => handleEdit(reply)}>
                                            <i className='tabler-edit' />
                                        </Button>
                                        <Button
                                            size='small'
                                            color='error'
                                            onClick={() => handleDelete(reply._id)}
                                        >
                                            <i className='tabler-trash' />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={2} align="center">
                                    No replies found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box display='flex' justifyContent='end' mt={4}>
                <Pagination
                    count={pageCount}
                    page={page}
                    onChange={handlePageChange}
                    color='primary'
                />
            </Box>
        </Card>
    )
}
