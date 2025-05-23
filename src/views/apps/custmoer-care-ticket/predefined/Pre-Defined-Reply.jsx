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
import { useRouter } from 'next/navigation' // ✅ Use correct router for App Router

export default function PredefinedReplyPage() {
    const router = useRouter() // ✅ useRouter must be inside the component

    const [search, setSearch] = useState('')
    const [replies, setReplies] = useState([])
    const [page, setPage] = useState(1)
    const [entries, setEntries] = useState(1)

    const fetchReplies = async () => {
        try {
            const result = await fetch('/api/replies')
            const data = await result.json()
            setReplies(data || [])
        } catch (error) {
            console.error('Failed to fetch replies')
        }
    }

    useEffect(() => {
        fetchReplies()
    }, [])

    const handlePageChange = (event, value) => {
        setPage(value)
    }

    const handleAdd = () => {
        router.push('/en/apps/custmore-tickets/pre-definend') // ✅ Safe to use here
    }

    const handleChange = event => {
        setEntries(event.target.value)
    }

    const filteredReplies = replies.filter(reply =>
        (reply.name || '').toLowerCase().includes(search.toLowerCase())
    )

    const handleDelete = async id => {
        try {
            const res = await fetch(`/api/replies/${id}`, { method: 'DELETE' })
            const data = await res.json()
            // toast.success(data.message || 'Reply deleted successfully')
            fetchReplies()
        } catch (error) {
            // toast.error('Failed to delete reply')
            console.error(error)
        }
    }

    const handleEdit = reply => {
        console.log('Edit reply:', reply)
    }

    return (
        <Card className='shadow-none' elevation={0}>
            <Card className='shadow-none'>
                <CardHeader className='py-2' title='Predifined Reply' />
            </Card>

            <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
                <Box
                    display='flex'
                    justifyContent='space-between'
                    alignItems='center'
                    className='p-2'
                    sx={{ borderBottom: '1px solid #e0e0e0', my: 2 }}
                >
                    <Button onClick={handleAdd} variant='contained' className='ml-3'>
                        NEW PREDEFINED REPLY
                    </Button>
                </Box>

                <div className='flex gap-2 mt-2 mb-4 ml-4'>
                    <Typography variant='body1'>Show</Typography>
                    <FormControl sx={{ marginLeft: 1, minWidth: 60 }}>
                        <Select
                            className='h-12'
                            value={entries}
                            onChange={handleChange}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Entries per page' }}
                        >
                            <MenuItem value={1}>1</MenuItem>
                            <MenuItem value={2}>2</MenuItem>
                            <MenuItem value={3}>3</MenuItem>
                        </Select>
                    </FormControl>
                    <Typography variant='body1'>entries</Typography>

                    <TextField
                        sx={{ marginLeft: 230 }}
                        size='small'
                        placeholder='Search'
                        value={search}
                        onChange={e => setSearch(e.target.value)}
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
                        <TableRow className='border-t '>
                            <TableCell>Predefined Reply Name</TableCell>
                            <TableCell>Options</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredReplies.map(reply => (
                            <TableRow key={reply._id}>
                                <TableCell>{reply.name}</TableCell>
                                <TableCell>
                                    <Button size='small' onClick={() => handleEdit(reply)}>
                                        <i className='tabler-edit' />
                                    </Button>
                                    <Button size='small' color='error' onClick={() => handleDelete(reply._id)}>
                                        <i className='tabler-trash' />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box display='flex' justifyContent='end' mt={4}>
                <Pagination count={10} page={page} onChange={handlePageChange} color='primary' />
            </Box>
        </Card>
    )
}
