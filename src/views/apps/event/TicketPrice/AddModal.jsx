'use client'
// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormControl from '@mui/material/FormControl'
import FormLabel from '@mui/material/FormLabel'
import FormHelperText from '@mui/material/FormHelperText'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { Autocomplete, Chip, FormControlLabel, IconButton, MenuItem, Radio, RadioGroup } from '@mui/material'
import Image from "@/services/imageService"
import { toast } from 'react-toastify'
import LanguageService from '@/services/event/masters/languageService'
import { Plus, Trash2 } from 'lucide-react'
import TicketService from '@/services/event/event_mgmt/ticketService'

const AddModal = ({ open, handleClose, handleClickOpen, getdata, Eventid }) => {
    const [Adddata, setAdddata] = useState({
        Eventid: Eventid,
        price: '',
        ticket_name: '',
        description: '',
        avail_ticket: '',
        variation_ticket: [],
        variation_ticket_type: [],
        variation_name: [],
        variation_price: [],
        limited_ticket: '',
        without_variation_price: '',
        language: '',
    });

    const [formErrors, setFormErrors] = useState({})
    const [image, setImage] = useState({ icon: null })
    const [variations, setVariations] = useState([
        { variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }
    ])

    const validateFields = (data) => {
        let errors = {}

        // Basic ticket info validation
        if (!data.ticket_name) errors.ticket_name = 'Ticket name is required'
        if (!data.description) errors.description = 'Description is required'
        if (!data.language) errors.language = 'Language is required'

        // Price type validation
        if (!data.price) {
            errors.price = 'Price type is required'
        } else {
            // Validation based on price type
            if (data.price === 'Free') {
                if (data.avail_ticket === 'Limited' && !data.limited_ticket) {
                    errors.limited_ticket = 'Ticket limit is required'
                } else if (data.avail_ticket === 'Limited' && isNaN(data.limited_ticket)) {
                    errors.limited_ticket = 'Ticket limit must be a number'
                }
            }
            else if (data.price === 'without_variation') {
                if (!data.without_variation_price) {
                    errors.without_variation_price = 'Price is required'
                } else if (isNaN(data.without_variation_price)) {
                    errors.without_variation_price = 'Price must be a number'
                }
            }
            else if (data.price === 'variation_wise') {
                if (variations.length === 0) {
                    errors.variations = 'At least one variation is required'
                }

                variations.forEach((variation, index) => {
                    if (!variation.variation_name) {
                        errors[`variation_name_${index}`] = 'Variation name is required'
                    }
                    if (!variation.variation_price) {
                        errors[`variation_price_${index}`] = 'Variation price is required'
                    } else if (isNaN(variation.variation_price)) {
                        errors[`variation_price_${index}`] = 'Price must be a number'
                    }
                    if (variation.variation_ticket_type === 'Limited' && !variation.variation_ticket) {
                        errors[`variation_ticket_${index}`] = 'Ticket quantity is required'
                    } else if (variation.variation_ticket_type === 'Limited' && isNaN(variation.variation_ticket)) {
                        errors[`variation_ticket_${index}`] = 'Ticket quantity must be a number'
                    }
                })
            }
        }

        return errors
    }

    const handleChangeVariation = (index, e) => {
        const { name, value } = e.target;
        const updated = [...variations];
        updated[index][name] = value;
        setVariations(updated);

        // Update Adddata with all variations
        const variationData = {
            variation_name: updated.map(v => v.variation_name),
            variation_price: updated.map(v => v.variation_price),
            variation_ticket: updated.map(v => v.variation_ticket),
            variation_ticket_type: updated.map(v => v.variation_ticket_type)
        };

        setAdddata(prev => ({
            ...prev,
            ...variationData
        }));

        // Clear error when user starts typing
        if (formErrors[`${name}_${index}`]) {
            setFormErrors(prev => ({ ...prev, [`${name}_${index}`]: '' }));
        }
    };

    const addVariation = () => {
        const newVariations = [
            ...variations,
            { variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }
        ];
        setVariations(newVariations);

        // Update Adddata with the new empty variation
        setAdddata(prev => ({
            ...prev,
            variation_name: [...prev.variation_name, ''],
            variation_price: [...prev.variation_price, ''],
            variation_ticket: [...prev.variation_ticket, ''],
            variation_ticket_type: [...prev.variation_ticket_type, 'Unlimited']
        }));
    };

    const removeVariation = (index) => {
        const updated = [...variations];
        updated.splice(index, 1);
        setVariations(updated);

        // Update Adddata by removing the corresponding variation
        setAdddata(prev => ({
            ...prev,
            variation_name: prev.variation_name.filter((_, i) => i !== index),
            variation_price: prev.variation_price.filter((_, i) => i !== index),
            variation_ticket: prev.variation_ticket.filter((_, i) => i !== index),
            variation_ticket_type: prev.variation_ticket_type.filter((_, i) => i !== index)
        }));

        // Remove any errors for this variation
        const newErrors = { ...formErrors };
        ['variation_name', 'variation_price', 'variation_ticket', 'variation_ticket_type'].forEach(field => {
            delete newErrors[`${field}_${index}`];
        });
        setFormErrors(newErrors);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAdddata(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    };

    useEffect(() => {
        // Reset relevant fields when price changes
        setAdddata(prev => ({
            ...prev,
            avail_ticket: '',
            limited_ticket: '',
            without_variation_price: '',
            variation_name: [],
            variation_price: [],
            variation_ticket: [],
            variation_ticket_type: []
        }));

        // Reset variations if changing from variation_wise
        setVariations([{ variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }]);

        // Clear price-related errors
        setFormErrors(prev => {
            const newErrors = { ...prev };
            ['avail_ticket', 'limited_ticket', 'without_variation_price',
                'variation_name', 'variation_price', 'variation_ticket', 'variation_ticket_type'].forEach(field => {
                    delete newErrors[field];
                });
            return newErrors;
        });
    }, [Adddata.price]);

    const handleSubmit = async () => {
        const errors = validateFields({ ...Adddata })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }

        try {
            // Prepare the data to be sent
            const payload = {
                ...Adddata,
                // For variation_wise, ensure we send all variation arrays
                ...(Adddata.price === 'variation_wise' && {
                    variation_name: variations.map(v => v.variation_name),
                    variation_price: variations.map(v => v.variation_price),
                    variation_ticket: variations.map(v => v.variation_ticket),
                    variation_ticket_type: variations.map(v => v.variation_ticket_type)
                })
            };

            const response = await TicketService.Post(payload);
            if (response.success === true) {
                toast.success(response.message)
                getdata()
                handleClose()
            }
        } catch (error) {
            toast.error("Failed to add ticket")
            console.error(error)
        }
    }

    console.log(Adddata)
    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        const getLanguages = async () => {
            const response = await LanguageService.Get();
            if (response.success === true) {
                setLanguages(response.data);
            }
        }
        getLanguages();
    }, [])

    return (
        <Dialog
            onClose={handleClose}
            fullWidth
            maxWidth='md'
            aria-labelledby='customized-dialog-title'
            open={open}
            closeAfterTransition={false}
            PaperProps={{ sx: { overflow: 'visible' } }}
        >
            <DialogTitle id='customized-dialog-title'>
                <Typography variant='h5' component='span'>
                    Add Ticket
                </Typography>
                <DialogCloseButton onClick={handleClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>
            <DialogContent>
                <div className='flex flex-col'>
                    <FormControl error={!!formErrors.price} component="fieldset" className='m-2'>
                        <FormLabel component="legend">Price:</FormLabel>
                        <RadioGroup
                            row
                            aria-label='price'
                            onChange={handleChange}
                            name='price'
                            value={Adddata.price}
                        >
                            <FormControlLabel value='Free' control={<Radio size='small' />} label='Free Tickets' />
                            <FormControlLabel value='variation_wise' control={<Radio />} label='Variation Wise' />
                            <FormControlLabel value='without_variation' control={<Radio />} label='Without Variation' />
                        </RadioGroup>
                        <FormHelperText>{formErrors.price}</FormHelperText>
                    </FormControl>

                    {Adddata.price === 'Free' && (
                        <div className='border-2 border-gray-500 rounded-md mx-2 shadow'>
                            <FormControl error={!!formErrors.avail_ticket} component="fieldset" className='m-2'>
                                <FormLabel component="legend">Total Number of Available Tickets:</FormLabel>
                                <RadioGroup
                                    row
                                    aria-label='available-tickets'
                                    onChange={handleChange}
                                    name='avail_ticket'
                                    value={Adddata.avail_ticket}
                                >
                                    <FormControlLabel value='Unlimited' control={<Radio size='small' />} label='Unlimited' />
                                    <FormControlLabel value='Limited' control={<Radio />} label='Limited' />
                                </RadioGroup>
                                <FormHelperText>{formErrors.avail_ticket}</FormHelperText>
                            </FormControl>

                            {Adddata.price === 'Free' && Adddata.avail_ticket === 'Limited' && (
                                <div className='m-2'>
                                    <CustomTextField
                                        className='w-96'
                                        name='limited_ticket'
                                        label='Total Number of Available Tickets'
                                        onChange={handleChange}
                                        value={Adddata.limited_ticket || ''}
                                        multiline
                                        rows={1}
                                        variant='outlined'
                                        error={!!formErrors.limited_ticket}
                                        helperText={formErrors.limited_ticket}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </div>


                <div className='m-2'>
                    <CustomTextField
                        fullWidth
                        name='ticket_name'
                        label='Ticket Name'
                        onChange={handleChange}
                        value={Adddata.ticket_name || ''}
                        multiline
                        rows={1}
                        variant='outlined'
                        error={!!formErrors.ticket_name}
                        helperText={formErrors.ticket_name}
                    />
                </div>

                <div className='m-2'>
                    <CustomTextField
                        fullWidth
                        className='mb-2'
                        name='description'
                        label='Description'
                        onChange={handleChange}
                        value={Adddata.description || ''}
                        multiline
                        rows={6}
                        variant='outlined'
                        error={!!formErrors.description}
                        helperText={formErrors.description}
                    />
                </div>

                {Adddata.price === 'variation_wise' && (
                    <div className='space-y-4 my-2'>
                        {variations.map((item, index) => (
                            <div
                                key={index}
                                className='flex flex-wrap items-center m-2 border-2 border-gray-300 p-4 shadow-md rounded-md gap-2 justify-between'
                            >
                                <CustomTextField
                                    name='variation_name'
                                    label='Variation Name'
                                    onChange={(e) => handleChangeVariation(index, e)}
                                    value={item.variation_name}
                                    className='w-52'
                                    error={!!formErrors[`variation_name_${index}`]}
                                    helperText={formErrors[`variation_name_${index}`]}
                                />

                                <CustomTextField
                                    name='variation_price'
                                    label='Variation Price'
                                    onChange={(e) => handleChangeVariation(index, e)}
                                    value={item.variation_price}
                                    className='w-52'
                                    error={!!formErrors[`variation_price_${index}`]}
                                    helperText={formErrors[`variation_price_${index}`]}
                                />

                                <FormControl component="fieldset" className='m-2'>
                                    <FormLabel component="legend">Ticket Availability:</FormLabel>
                                    <RadioGroup
                                        row
                                        aria-label='variation-ticket-type'
                                        name='variation_ticket_type'
                                        value={item.variation_ticket_type || 'Unlimited'}
                                        onChange={(e) => handleChangeVariation(index, e)}
                                    >
                                        <FormControlLabel value='Unlimited' control={<Radio size='small' />} label='Unlimited' />
                                        <FormControlLabel value='Limited' control={<Radio />} label='Limited' />
                                    </RadioGroup>
                                </FormControl>

                                {item.variation_ticket_type === 'Limited' && (
                                    <CustomTextField
                                        name='variation_ticket'
                                        label='Ticket Quantity'
                                        onChange={(e) => handleChangeVariation(index, e)}
                                        value={item.variation_ticket}
                                        className='w-52'
                                        error={!!formErrors[`variation_ticket_${index}`]}
                                        helperText={formErrors[`variation_ticket_${index}`]}
                                    />
                                )}

                                <IconButton
                                    color='error'
                                    onClick={() => removeVariation(index)}
                                    disabled={variations.length === 1}
                                >
                                    <Trash2 size={20} />
                                </IconButton>
                            </div>
                        ))}

                        <Button
                            variant='outlined'
                            startIcon={<Plus size={18} />}
                            onClick={addVariation}
                            className='mt-2 mx-2'
                        >
                            Add Variation
                        </Button>
                        {formErrors.variations && (
                            <Typography color="error" variant="caption">{formErrors.variations}</Typography>
                        )}
                    </div>
                )}

                <div className='flex items-center gap-2 justify-between flex-wrap'>
                    <div className='m-2'>
                        <CustomTextField
                            select
                            className='w-96'
                            name='language'
                            label='Language'
                            value={Adddata.language}
                            onChange={handleChange}
                            error={!!formErrors.language}
                            helperText={formErrors.language}
                        >
                            {languages.map((language) => (
                                <MenuItem key={language._id} value={language._id}>
                                    {language.name}
                                </MenuItem>
                            ))}
                        </CustomTextField>
                    </div>

                    {Adddata.price === 'without_variation' && (
                        <div>
                            <CustomTextField
                                name='without_variation_price'
                                label='Ticket Price'
                                onChange={handleChange}
                                value={Adddata.without_variation_price || ''}
                                className='w-96 m-2'
                                variant='outlined'
                                error={!!formErrors.without_variation_price}
                                helperText={formErrors.without_variation_price}
                            />
                        </div>
                    )}


                </div>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleSubmit} variant='contained'>
                    Add Ticket
                </Button>
                <Button onClick={handleClose} variant='tonal' color='secondary'>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default AddModal
