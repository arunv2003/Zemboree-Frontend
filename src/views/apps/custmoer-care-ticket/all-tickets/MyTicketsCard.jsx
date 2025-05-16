'use client'

// MUI Imports

import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import { Grid2 } from '@mui/material'

const stats = [
    { title: 'Answered Tickets', value: '0' },
    { title: 'InProgress Tickets', value: '0' },
    { title: 'Open Tickets', value: '1' },
    { title: 'Close Tickets', value: '0' },

];


export const DemoCard = () => {
    return (
        <Grid2 container spacing={4}>
            {stats.map((stat, index) => (
                <Grid2 key={index} xs={12} sm={6} md={4} lg={2.4} flex={'MoveLeft'}>
                    <Card className=" border" sx={{ boxShadow: 'none', }}>
                        <CardHeader title={stat.title} />
                        <CardContent>
                            <Typography variant="h4" color="text.primary">
                                {stat.value}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid2>
            ))}
        </Grid2>
    );
};
