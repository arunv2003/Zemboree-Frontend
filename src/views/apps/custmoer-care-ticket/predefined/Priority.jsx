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
import { Search } from 'lucide-react'
import Pagination from '@mui/material/Pagination'

export default function PriorityPage() {
    const [search, setSearch] = useState('')
    const [replies, setReplies] = useState([])
    const [entries, setEntries] = useState(1)
    const [page, setPage] = useState(1)

    // Fetch replies example (commented out)
    // const fetchReplies = async () => {
    //   try {
    //     const result = await fetch('/api/replies')
    //     const data = await result.json()
    //     setReplies(data || [])
    //   } catch (error) {
    //     // handle error
    //   }
    // }
    // useEffect(() => {
    //   fetchReplies()
    // }, [])

    const handleEntriesChange = event => {
        setEntries(event.target.value)
    }

    const handlePageChange = (event, value) => {
        setPage(value)
    }

    const filteredReplies = replies
        .filter(reply => (reply.name || '').toLowerCase().includes(search.toLowerCase()))
        .slice(0, entries) // limit by entries

    return (
        <Card className='shadow-none' elevation={0}>
            <Card className='shadow-none'>
                <CardHeader className='py-2' title='Priority' />
            </Card>

            <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
                <Box
                    display='flex'
                    justifyContent='space-between'
                    alignItems='center'
                    className='p-4'
                    sx={{ borderBottom: '1px solid #e0e0e0' }}
                >
                    <Button variant='contained' className='text-white'>
                        New Priority
                    </Button>

                    <Button
                        variant='outlined'
                        sx={{ marginLeft: 2 }}
                    >
                        Reload
                    </Button>
                </Box>

                {/* Entries and Search section with bottom border */}
                <div
                    className='flex gap-2 mt-2 ml-2'
                    style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}
                >
                    <Typography variant='body1'>Show</Typography>
                    <FormControl sx={{ marginLeft: 1, minWidth: 60 }}>
                        <Select
                            className='h-12'
                            value={entries}
                            onChange={handleEntriesChange}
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
                        sx={{ marginLeft: 'auto', marginRight: '14px' }}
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
                        <TableRow>
                            <TableCell sx={{ width: '33.33%' }}>ID</TableCell>
                            <TableCell sx={{ width: '33.33%' }}>Ticket Priority Name</TableCell>
                            <TableCell sx={{ width: '33.33%' }}>Options</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {filteredReplies.map((reply, index) => (
                            <TableRow key={reply._id || index}>
                                <TableCell sx={{ width: '33.33%' }}>{index + 1}</TableCell>
                                <TableCell sx={{ width: '33.33%' }}>{reply.name}</TableCell>
                                <TableCell sx={{ width: '33.33%' }}>
                                    <Button
                                        size='small'
                                        onClick={() => {
                                            /* handleEdit(reply) */
                                        }}
                                    >
                                        <i className='tabler-edit' />
                                    </Button>
                                    <Button
                                        size='small'
                                        color='error'
                                        onClick={() => {
                                            /* handleCancel(reply._id) */
                                        }}
                                    >
                                        <i className='tabler-x' />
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
