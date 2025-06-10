'use client'
import React, { useState, useEffect } from 'react'
import {
    TableRow,
    Table,
    TableContainer,
    TableHead,
    TableCell,
    TableSortLabel,
    TableBody,
    Typography,
    Button,
    FormControl,
    Select,
    MenuItem
} from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'

const rowsPerPageOptions = [5, 10, 25, 50]

function LeaderMonthlyTable() {
    const [quizType, setQuizType] = useState([
        { _id: '1', id: '1', name: 'John Doe', email: 'john@example.com', score: 95, rank: 1, prize: 'Gold' },
        { _id: '2', id: '2', name: 'Jane Smith', email: 'jane@example.com', score: 90, rank: 2, prize: 'Silver' },
        { _id: '3', id: '3', name: 'Bob Brown', email: 'bob@example.com', score: 85, rank: 3, prize: 'Bronze' }
    ])
    const [search, setSearch] = useState('')
    const [filteredData, setFilteredData] = useState([])

    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [orderBy, setOrderBy] = useState('id')
    const [order, setOrder] = useState('asc')

    useEffect(() => {
        const searchTerm = search.toLowerCase()
        const filtered = quizType.filter(item =>
            item.id?.toString().includes(searchTerm) ||
            item.name?.toLowerCase().includes(searchTerm) ||
            item.email?.toLowerCase().includes(searchTerm) ||
            item.score?.toString().includes(searchTerm) ||
            item.rank?.toString().includes(searchTerm) ||
            item.prize?.toLowerCase().includes(searchTerm)
        )
        setFilteredData(filtered)
    }, [search, quizType])

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc'
        setOrder(isAsc ? 'desc' : 'asc')
        setOrderBy(property)
    }

    const sortedData = [...filteredData].sort((a, b) => {
        if (a[orderBy] < b[orderBy]) return order === 'asc' ? -1 : 1
        if (a[orderBy] > b[orderBy]) return order === 'asc' ? 1 : -1
        return 0
    })

    const paginatedData = sortedData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setCurrentPage(1)
    }

    return (
        <div>
            <TableContainer className='shadow p-6'>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='mb-4'>Leaderboard Monthly</h3>
                    <div className='flex items-center gap-2'>
                        <CustomTextField
                            placeholder='Search...'
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Typography variant='body2'>Rows per page:</Typography>
                        <FormControl size='small' variant='standard'>
                            <Select
                                value={rowsPerPage}
                                className='mx-2 w-16'
                                onChange={handleChangeRowsPerPage}
                            >
                                {rowsPerPageOptions.map(option => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                </div>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            {['id', 'name', 'email', 'score', 'rank', 'prize'].map(column => (
                                <TableCell key={column} className='p-2'>
                                    <TableSortLabel
                                        active={orderBy === column}
                                        direction={orderBy === column ? order : 'asc'}
                                        onClick={() => handleRequestSort(column)}
                                    >
                                        {column.charAt(0).toUpperCase() + column.slice(1)}
                                    </TableSortLabel>
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row._id} className='border-b'>
                                <TableCell className='p-2'>{row.id}</TableCell>
                                <TableCell className='p-2'>{row.name}</TableCell>
                                <TableCell className='p-2'>{row.email}</TableCell>
                                <TableCell className='p-2'>{row.score}</TableCell>
                                <TableCell className='p-2'>{row.rank}</TableCell>
                                <TableCell className='p-2'>{row.prize}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className='flex flex-col sm:flex-row justify-between items-center m-4 gap-4'>
                    <Typography variant='body2' className='text-gray-600'>
                        Showing {(currentPage - 1) * rowsPerPage + 1}–{Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} entries
                    </Typography>
                    <PaginationRounded
                        count={Math.ceil(filteredData.length / rowsPerPage)}
                        page={currentPage}
                        onChange={(event, value) => setCurrentPage(value)}
                    />
                </div>
            </TableContainer>
        </div>
    )
}

export default LeaderMonthlyTable
