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
    Select,
} from '@mui/material'
import { Search } from 'lucide-react'
import Pagination from '@mui/material/Pagination'
import allTicketService from '@/services/custmore-care-ticket/allTicketService'
import { toast } from 'react-toastify'  // <-- make sure react-toastify is installed and imported

export default function PriorityPage() {
    const [search, setSearch] = useState('')
    const [replies, setReplies] = useState([])
    const [entries, setEntries] = useState(10)
    const [page, setPage] = useState(1)

    useEffect(() => {
        fetchTickets()
    }, [])

    const fetchTickets = async () => {
        try {
            const res = await allTicketService.getAllTickets()
            let dataArray = []

            if (Array.isArray(res?.data)) {
                dataArray = res.data
            } else if (Array.isArray(res?.data?.priorities)) {
                dataArray = res.data.priorities
            } else if (Array.isArray(res?.data?.tickets)) {
                dataArray = res.data.tickets
            }

            setReplies(dataArray)
        } catch (error) {
            console.error('Error fetching tickets:', error?.message || error)
            setReplies([])
        }
    }

    const handleEntriesChange = (event) => {
        const value = Number(event.target.value)
        setEntries(value)
        setPage(1)
    }

    const handleSearchChange = (event) => {
        setSearch(event.target.value)
        setPage(1)
    }

    const handlePageChange = (event, value) => {
        setPage(value)
    }

    // Filter by priority name, case-insensitive
    const filteredReplies = replies.filter((reply) => {
        const priorityName = reply.priority || ''
        return priorityName.toLowerCase().includes(search.toLowerCase())
    })

    // Slice the filtered data for current page
    const paginatedReplies = filteredReplies.slice(
        (page - 1) * entries,
        page * entries
    )

    const totalPages = Math.max(1, Math.ceil(filteredReplies.length / entries))

    const handleDelete = async (id) => {
        if (!id) return
        try {
            const res = await allTicketService.deleteTicket(id)
            toast.success(res?.message || 'Ticket deleted successfully')
            fetchTickets()
        } catch (error) {
            console.error('Delete failed:', error)
            toast.error('Failed to delete ticket')
        }
    }

    return (
        <Card className="shadow-none" elevation={0}>
            <Card className="shadow-none">
                <CardHeader className="py-2" title="Priority" />
            </Card>

            <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    className="p-4"
                    sx={{ borderBottom: '1px solid #e0e0e0' }}
                >
                    <Button variant="contained" className="text-white">
                        New Priority
                    </Button>

                    <Button variant="outlined" sx={{ marginLeft: 2 }} onClick={fetchTickets}>
                        Reload
                    </Button>
                </Box>

                <Box
                    display="flex"
                    alignItems="center"
                    gap={2}
                    sx={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', paddingLeft: 2, paddingRight: 2, marginTop: 2 }}
                >
                    <Typography variant="body1">Show</Typography>

                    <FormControl sx={{ minWidth: 80 }}>
                        <Select
                            value={entries}
                            onChange={handleEntriesChange}
                            displayEmpty
                            inputProps={{ 'aria-label': 'Entries per page' }}
                        >
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={25}>25</MenuItem>
                            <MenuItem value={50}>50</MenuItem>
                        </Select>
                    </FormControl>

                    <Typography variant="body1">entries</Typography>

                    <TextField
                        sx={{ marginLeft: 'auto' }}
                        size="small"
                        placeholder="Search"
                        value={search}
                        onChange={handleSearchChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ width: '33.33%' }}>ID</TableCell>
                            <TableCell sx={{ width: '33.33%' }}>Ticket Priority Name</TableCell>
                            <TableCell sx={{ width: '33.33%' }}>Options</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedReplies.length > 0 ? (
                            paginatedReplies.map((reply, index) => {
                                const priorityName = reply.priority || 'N/A'

                                return (
                                    <TableRow key={reply._id || index}>
                                        <TableCell>{(page - 1) * entries + index + 1}</TableCell>
                                        <TableCell>{priorityName}</TableCell>
                                        <TableCell>
                                            <Button size="small" onClick={() => { /* handleEdit(reply) */ }}>
                                                <i className="tabler-edit" />
                                            </Button>
                                            <Button size="small" color="error" onClick={() => handleDelete(reply._id)}>
                                                <i className="tabler-x" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                )
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} align="center">
                                    No priorities found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                <Box display="flex" justifyContent="end" mt={4} p={2}>
                    <Pagination
                        count={totalPages}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                    />
                </Box>
            </TableContainer>
        </Card>
    )
}
