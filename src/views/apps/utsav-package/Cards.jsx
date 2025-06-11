'use client'

import { useState } from 'react'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Box from '@mui/material/Box'

const TicketStatsCards = () => {
    const [tickets] = useState([])
    const [loading] = useState(false)

    const ticketArray = Array.isArray(tickets) ? tickets : []

    const stats = [
        { title: 'ALL', value: ticketArray.length, },//color: '#1976d2'
        { title: 'ACTIVE', value: ticketArray.filter(t => t.status === 'Close').length, },//color: '#4caf50'
        { title: 'EXPIRED', value: ticketArray.filter(t => t.status === 'Open').length, },//color: '#f44336'
    ]

    return (

        <Box sx={{ p: 2 }}>
            <Box
                display="flex"
                flexWrap="wrap"
                gap={3}
                justifyContent="center"
            >
                {stats.map((stat, index) => (
                    <Box
                        key={index}
                        sx={{
                            flex: '1 1 250px',
                            maxWidth: '300px',
                            display: 'flex',
                            justifyContent: 'center',
                        }}
                    >
                        <Card
                            sx={{
                                border: '1px solid #ccc',
                                borderBottom: `4px solid ${stat.color}`,
                                height: '180px',
                                width: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                textAlign: 'center',
                                boxShadow: 'none',
                            }}
                        >
                            <CardHeader
                                title={stat.title}
                                sx={{ textAlign: 'center', pb: 0 }}
                            />
                            <CardContent>
                                <Typography variant="h4" color="text.primary">
                                    {loading ? 'Loading...' : stat.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                ))}
            </Box>
        </Box>
    )
}

export default TicketStatsCards
