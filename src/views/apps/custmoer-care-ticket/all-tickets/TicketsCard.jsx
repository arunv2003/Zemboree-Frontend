'use client'

import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Box from '@mui/material/Box'

import TicketLists from '@/views/apps/custmoer-care-ticket/all-tickets/TicketsList'

const stats = [
    { title: 'Total Tickets', value: '10', color: '#1976d2' },
    { title: 'Closed Tickets', value: '1', color: '#4caf50' },
    { title: 'Open Tickets', value: '2', color: '#f44336' },
    { title: 'Pending Tickets', value: '7', color: '#ff9800' },
    { title: 'Resolved Tickets', value: '0', color: '#9c27b0' }
]

const TicketStatsCards = () => {
    return (
        <Box>
            <Box display="flex" flexWrap="wrap" gap={2} justifyContent="space-between">
                {stats.map((stat, index) => (
                    <Box key={index} flex="1 1 19%" minWidth="200px">
                        <Card
                            sx={{
                                borderBottom: `4px solid ${stat.color}`,
                                boxShadow: 3,
                                height: '100%'
                            }}
                        >
                            <CardHeader title={stat.title} />
                            <CardContent>
                                <Typography variant='h4' color='text.primary'>
                                    {stat.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                ))}
            </Box>

            <Box mt={4}>
                <TicketLists />
            </Box>
        </Box>
    )
}

export default TicketStatsCards
