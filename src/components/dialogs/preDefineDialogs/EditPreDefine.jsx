'use client'

import { useState, useEffect } from 'react'
import { Box, Button, Card, CardContent, TextField, Grid } from '@mui/material'
import { toast } from 'react-toastify'
import predefinedService from '@/services/custmore-care-ticket/predefinedService'

const EditPreDefine = ({ data, setOpenPreDefine, fetchReplies }) => {
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (data && data.name) {
            setMessage(data.name)
        }
    }, [data])

    const handleSubmit = async () => {
        if (!message.trim()) {
            toast.error('Message cannot be empty')
            return
        }

        try {
            const id = data._id
            const res = await predefinedService.updateReply(id, message)

            if (res) {
                toast.success('Reply updated successfully')
                setOpenPreDefine(false)
                fetchReplies()  // Refresh the list after update
            } else {
                toast.error('Failed to update reply')
            }
        } catch (error) {
            toast.error('Update failed: ' + (error?.message || 'Unknown error'))
        }
    }

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            sx={{ width: '100%', padding: 4 }}
        >
            <Card
                sx={{
                    width: { xs: '100%', sm: 400, md: 500 },
                    padding: 3,
                }}
            >
                <CardContent>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Message *"
                                size="small"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <Box display="flex" gap={2}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    sx={{ color: 'white' }}
                                    onClick={handleSubmit}
                                >
                                    Save
                                </Button>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    onClick={() => setOpenPreDefine(false)}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Box>
    )
}

export default EditPreDefine
