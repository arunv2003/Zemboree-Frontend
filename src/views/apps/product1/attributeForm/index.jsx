'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card, Checkbox, Divider, MenuItem, Tab, Tabs, TextField, Typography, FormControlLabel, IconButton, Paper } from '@mui/material'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { DragHandle, Delete } from '@mui/icons-material'
import attributeService from '@/services/attribute/attribute.service'
import productCategoryService from '@/services/product/productCategory'

const AttributeForm = ({ mode, id = null }) => {
    const [tab, setTab] = useState(0)
    const [attributeSet, setAttributeSet] = useState('')
    const [name, setName] = useState('')
    const [categories, setCategories] = useState([])
    const [filterable, setFilterable] = useState(true)
    const [mandatory, setMandatory] = useState(false)
    const [values, setValues] = useState([{ id: Date.now().toString(), text: '' }])

    const router = useRouter()

    useEffect(() => {
        if (mode === 'edit' && id) {
            attributeService.getById(id).then(res => {
                const data = res.data
                setAttributeSet(data.attributeSet || '')
                setName(data.name || '')
                setCategories(data.categories || [])
                setFilterable(data.filterable ?? true)
                setMandatory(data.mandatory ?? false)
                setValues(data.values?.map((val, index) => ({
                    id: `${Date.now()}-${index}`,
                    text: val
                })) || [{ id: Date.now().toString(), text: '' }])
            })
        }
    }, [mode, id])

    const handleSubmit = async () => {
        const payload = {
            attributeSet,
            name,
            categories,
            filterable,
            mandatory,
            values: values.filter(v => v.text.trim() !== '').map(v => v.text),
        }

        if (mode === 'create') {
            await attributeService.create(payload)
        } else {
            await attributeService.update(id, payload)
        }

        router.push('/admin/attribute')
    }

    const handleAddValue = () => {
        setValues([...values, { id: Date.now().toString(), text: '' }])
    }

    const handleRemoveValue = (id) => {
        if (values.length > 1) {
            setValues(values.filter(value => value.id !== id))
        }
    }

    const handleDragEnd = (result) => {
        if (!result.destination) return

        const items = Array.from(values)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)
        setValues(items)
    }

    const handleValueChange = (id, newText) => {
        setValues(values.map(value =>
            value.id === id ? { ...value, text: newText } : value
        ))
    }

    return (
        <Card className="p-6">
            <Typography variant="h5" className="mb-4">
                {mode === 'create' ? 'Create Attribute' : 'Edit Attribute'}
            </Typography>

            <Tabs value={tab} onChange={(_, newVal) => setTab(newVal)}>
                <Tab label="General" />
                <Tab label="Values" />
            </Tabs>

            <Divider sx={{ my: 2 }} />

            {tab === 0 && (
                <div className="space-y-4">
                    <TextField
                        label="Attribute Set"
                        size="small"
                        value={attributeSet}
                        onChange={e => setAttributeSet(e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Name"
                        size="small"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Categories"
                        select
                        size="small"
                        SelectProps={{ multiple: true }}
                        value={categories}
                        onChange={e => setCategories(e.target.value)}
                        fullWidth
                    >
                        <MenuItem value="Suits & Blazer">Suits & Blazer</MenuItem>
                        <MenuItem value="Camera">Camera</MenuItem>
                    </TextField>

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={filterable}
                                onChange={e => setFilterable(e.target.checked)}
                            />
                        }
                        label="Use this attribute for filtering products"
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={mandatory}
                                onChange={e => setMandatory(e.target.checked)}
                            />
                        }
                        label="Is it mandatory?"
                    />

                    <Button className='flex' variant="contained" onClick={() => setTab(1)}>Next</Button>
                </div>
            )}

            {tab === 1 && (
                <div className="space-y-4">
                    <DragDropContext onDragEnd={handleDragEnd}>
                        <Droppable droppableId="values">
                            {(provided) => (
                                <Paper
                                    ref={provided.innerRef}
                                    {...provided.droppableProps}
                                    elevation={0}
                                    sx={{
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        borderRadius: 1,
                                        overflow: 'hidden'
                                    }}
                                >
                                    {values.map((value, index) => (
                                        <Draggable key={value.id} draggableId={value.id} index={index}>
                                            {(provided, snapshot) => (
                                                <Paper
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    elevation={0}
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 1,
                                                        p: 1,
                                                        borderBottom: '1px solid',
                                                        borderColor: 'divider',
                                                        backgroundColor: snapshot.isDragging ? 'action.hover' : 'background.paper',
                                                        transition: 'background-color 0.2s ease',
                                                        ...provided.draggableProps.style
                                                    }}
                                                >
                                                    {/* More visible drag handle */}
                                                    <IconButton
                                                        {...provided.dragHandleProps}
                                                        size="small"
                                                        sx={{
                                                            color: 'text.secondary',
                                                            '&:hover': {
                                                                color: 'primary.main',
                                                                backgroundColor: 'action.hover'
                                                            },
                                                            cursor: 'grab',
                                                            '&:active': {
                                                                cursor: 'grabbing'
                                                            }
                                                        }}
                                                    >
                                                        <DragHandle fontSize="medium" />
                                                    </IconButton>

                                                    <TextField
                                                        fullWidth
                                                        size="small"
                                                        value={value.text}
                                                        onChange={(e) => handleValueChange(value.id, e.target.value)}
                                                        placeholder={`Value ${index + 1}`}
                                                        sx={{
                                                            '& .MuiOutlinedInput-root': {
                                                                backgroundColor: 'background.paper'
                                                            }
                                                        }}
                                                    />

                                                    <IconButton
                                                        onClick={() => handleRemoveValue(value.id)}
                                                        size="small"
                                                        color="error"
                                                        disabled={values.length <= 1}
                                                        sx={{
                                                            '&:hover': {
                                                                backgroundColor: 'error.light'
                                                            }
                                                        }}
                                                    >
                                                        <Delete fontSize="small" />
                                                    </IconButton>
                                                </Paper>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </Paper>
                            )}
                        </Droppable>
                    </DragDropContext>

                    <Button className='flex-1' variant="outlined" onClick={handleAddValue}> Add New Value </Button>
                    <div className="flex gap-4 mt-4">
                        <Button variant="outlined" onClick={() => setTab(0)}> Back </Button>
                        <Button variant="contained" onClick={handleSubmit}> Save </Button>
                    </div>
                </div>
            )}
        </Card>
    )
}

export default AttributeForm
