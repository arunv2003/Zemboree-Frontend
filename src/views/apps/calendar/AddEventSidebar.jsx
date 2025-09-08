'use client'

import { useState, useEffect, forwardRef, useCallback } from 'react'

// MUI Imports
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import Switch from '@mui/material/Switch'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import Checkbox from '@mui/material/Checkbox'

// Form + Scroll
import { useForm, Controller } from 'react-hook-form'
import PerfectScrollbar from 'react-perfect-scrollbar'

// Custom Components
import CustomTextField from '@core/components/mui/TextField'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

// Services
import EmployeeService from '@/services/employee/EmployeeService.js'
import CustomerService from '@/services/customers/createService.js'
import HomeBannerRoute from '@/services/utsav/banner/HomeBannerServices.js'
import calendarService from '@/services/calendar/calendar.service'
import DeleteConfirmationDialog from '../deleteConfirmation'

import { rowGap } from '@mui/system'
import { useAuth } from '@/contexts/AuthContext'
import { CheckCircle, FiberManualRecord } from '@mui/icons-material'

const capitalize = str => str && str[0].toUpperCase() + str.slice(1)

const requesterTypes = ['Vendor', 'Customer', 'Employee']

const defaultState = {
  url: '',
  title: '',
  guests: [],
  allDay: true,
  description: '',
  endDate: new Date(),
  calendar: 'Business',
  startDate: new Date(),
  requester: null
}

const AddEventSidebar = ({ selectedEvent, setEvents, addEventSidebarOpen, handleAddEventSidebarToggle }) => {
  const [values, setValues] = useState(defaultState)
  const isBelowSmScreen = useMediaQuery(theme => theme.breakpoints.down('sm'))
  const [requesterType, setRequesterType] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [searchData, setSearchData] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)

  const {
    control,
    setValue,
    clearErrors,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({ 
    defaultValues: { 
      title: '', 
      requesterType: '', 
      requester: null 
    } 
  })

  const PickersComponent = forwardRef((props, ref) => (
    <CustomTextField inputRef={ref} fullWidth {...props} label={props.label || ''} error={props.error} />
  ))

  const { hasPermission } = useAuth()

  const getOptionLabel = option => {
    if (!option || typeof option !== 'object') return ''

    const type = option.type || requesterType

    if (type === 'Vendor') {
      // Handle both original API response format and stored format
      const name = option?.contactInfo?.name?.trim() || option?.name?.trim() || ''
      const phone = option?.contactInfo?.phoneNo?.trim() || option?.mobile?.trim() || ''
      const id = option?.vendorId || option?.id || option?._id || ''
      return [name, phone, id].filter(Boolean).join(' - ')
    }

    if (type === 'Customer') {
      // Handle both original API response format and stored format
      const name = option?.name?.trim() || 
                   `${option?.firstName || ''} ${option?.lastName || ''}`.trim()
      const phone = option?.phone || option?.mobile || ''
      const id = option?.userId || option?.id || option?._id || ''
      return [name, phone, id].filter(Boolean).join(' - ')
    }

    if (type === 'Employee') {
      // Handle both original API response format and stored format
      const name = option?.name?.trim() || ''
      const phone = option?.phone || option?.mobile || ''
      const id = option?.employee_id || option?.id || option?._id || ''
      return [name, phone, id].filter(Boolean).join(' - ')
    }

    return ''
  }

  const resetToStoredValues = useCallback(() => {
    if (selectedEvent !== null) {
      const ext = selectedEvent.extendedProps || {}
      const requester = Array.isArray(ext.requester) ? ext.requester[0] : ext.requester || null

      // Reset form values using react-hook-form
      reset({
        title: selectedEvent.title || '',
        requesterType: requester?.type || '',
        requester: requester
      })

      // Set local state values
      setValues({
        url: selectedEvent.url || '',
        title: selectedEvent.title || '',
        allDay: selectedEvent.allDay,
        guests: ext.guests || [],
        description: ext.description || '',
        calendar: ext.calendar || 'Business',
        endDate: selectedEvent.end ? new Date(selectedEvent.end) : new Date(selectedEvent.start),
        startDate: selectedEvent.start ? new Date(selectedEvent.start) : new Date(),
        requester: requester
      })

      if (requester?.type) {
        setRequesterType(requester.type)
        setSelectedUser(requester)
        
        // Add the requester to search data first
        setSearchData(requester ? [requester] : [])
        
        // Use setTimeout to ensure requesterType is set before calling getOptionLabel
        setTimeout(() => {
          const displayLabel = getOptionLabel(requester)
          setInputValue(displayLabel)
        }, 0)
      } else {
        setRequesterType('')
        setSelectedUser(null)
        setInputValue('')
        setSearchData([])
      }
    }
  }, [selectedEvent, reset])

  const resetToEmptyValues = useCallback(() => {
    reset({
      title: '',
      requesterType: '',
      requester: null
    })
    setValues(defaultState)
    setRequesterType('')
    setInputValue('')
    setSearchData([])
    setSelectedUser(null)
  }, [reset])

  const handleSidebarClose = () => {
    resetToEmptyValues()
    clearErrors()
    handleAddEventSidebarToggle()
  }

  const fetchEvents = async () => {
    try {
      const res = await calendarService.getAllEvents()
      setEvents(res?.data || [])
    } catch {}
  }

  const handleCreateEvent = async eventData => {
    try {
      const res = await calendarService.createEvent(eventData)
      const created = res?.data
      if (created) {
        await fetchEvents()
      }
    } catch (err) {
      console.error('Error creating event:', err)
    }
  }

  const handleUpdateEvent = async eventData => {
    const id = selectedEvent?._def?.extendedProps?._id
    if (!id) return
    try {
      const res = await calendarService.updateEvent(id, eventData)
      const updated = res?.data
      if (updated) {
        setEvents(prev => prev.map(e => (e._id === updated._id ? { ...e, ...updated } : e)))
      }
    } catch {}
  }

  const handleDelete = async () => {
    const id = selectedEvent?._def?.extendedProps?._id
    if (!id) return
    try {
      await calendarService.deleteEvent(id)
      await fetchEvents()
      handleSidebarClose()
    } catch {}
  }

  const handleSearch = async searchValue => {
    if (!searchValue || searchValue.length < 3) {
      setSearchData([])
      return
    }

    try {
      let response
      if (requesterType === 'Vendor') {
        response = await HomeBannerRoute.getsearch({ search: searchValue })
      } else if (requesterType === 'Customer') {
        response = await CustomerService.getSerchUser(searchValue)
      } else if (requesterType === 'Employee') {
        response = await EmployeeService.getEmployeeDetailsByMobile(searchValue)
      }

      const result = Array.isArray(response?.data) ? response.data : [response.data]
      setSearchData(result.filter(Boolean)) // Filter out null/undefined values
    } catch (error) {
      console.error('Search failed:', error)
      setSearchData([])
    }
  }

  const handleSelect = (e, newValue) => {
    setSelectedUser(newValue)
    if (!newValue) return setValues(prev => ({ ...prev, requester: null }))

    let selected = { name: '', mobile: '', email: '', id: '', type: requesterType }
    if (requesterType === 'Vendor') {
      selected = {
        name: newValue?.contactInfo?.name || '',
        mobile: newValue?.contactInfo?.phoneNo || '',
        email: newValue?.contactInfo?.email || '',
        id: newValue?.vendorId || '',
        type: 'Vendor'
      }
    } else if (requesterType === 'Customer') {
      selected = {
        name: `${newValue?.firstName || ''} ${newValue?.lastName || ''}`.trim(),
        mobile: newValue?.phone || '',
        email: newValue?.email || '',
        id: newValue?.userId || '',
        type: 'Customer'
      }
    } else if (requesterType === 'Employee') {
      selected = {
        name: newValue?.name || '',
        mobile: newValue?.phone || '',
        email: newValue?.email || '',
        id: newValue?.employee_id || '',
        type: 'Employee'
      }
    }

    setValues(prev => ({ ...prev, requester: selected }))
  }

  const onSubmit = async data => {
    const eventPayload = {
      display: 'block',
      title: data.title,
      end: values.endDate,
      allDay: values.allDay,
      start: values.startDate,
      extendedProps: {
        calendar: capitalize(values.calendar),
        description: values.description,
        requester: values.requester || null
      }
    }

    if (selectedEvent && selectedEvent.title?.length) {
      await handleUpdateEvent(eventPayload)
    } else {
      await handleCreateEvent(eventPayload)
    }

    handleSidebarClose()
  }

  const handleStartDate = date => {
    if (date && date > values.endDate) {
      setValues({ ...values, startDate: new Date(date), endDate: new Date(date) })
    }
  }

  const ScrollWrapper = isBelowSmScreen ? 'div' : PerfectScrollbar

  useEffect(() => {
    if (selectedEvent) {
      resetToStoredValues()
    } else {
      resetToEmptyValues()
    }
  }, [addEventSidebarOpen, selectedEvent, resetToStoredValues, resetToEmptyValues])

  return (
    <Drawer
      anchor='right'
      open={addEventSidebarOpen}
      onClose={handleSidebarClose}
      ModalProps={{ keepMounted: true }}
      sx={{ '& .MuiDrawer-paper': { width: ['100%', 400] } }}
    >
      <Box className='flex justify-between items-center sidebar-header plb-5 pli-6 border-be'>
        <Typography variant='h5'>{selectedEvent?.title?.length ? 'Update Calendar' : 'Add Calendar'}</Typography>
        <Box className='flex items-center gap-2'>
          {selectedEvent?.title?.length > 0 && hasPermission('event_calendar_calendar:delete') && (
            <DeleteConfirmationDialog
              itemName='calender'
              onConfirm={() => handleDelete(selectedEvent?._def?.extendedProps?._id)}
              icon={<i className='tabler-trash text-2xl text-error' />}
            />
          )}

          <IconButton size='small' onClick={handleSidebarClose}>
            <i className='tabler-x text-2xl text-textPrimary' />
          </IconButton>
        </Box>
      </Box>

      <ScrollWrapper>
        <Box className='sidebar-body plb-5 pli-6'>
          <form onSubmit={handleSubmit(onSubmit)} autoComplete='off' className='flex flex-col gap-6'>
            <Controller
              name='title'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  label='Title'
                  value={value}
                  onChange={onChange}
                  {...(errors.title && { error: true, helperText: 'This field is required' })}
                />
              )}
            />

            <CustomTextField
              select
              fullWidth
              label='Calendar'
              value={values.calendar}
              onChange={e => setValues({ ...values, calendar: e.target.value })}
            >
              <MenuItem value='Personal'>
                <Box display='flex' alignItems='center' gap={1}>
                  <FiberManualRecord fontSize='extrasmall' color='error' />
                  Personal
                </Box>
              </MenuItem>
              <MenuItem value='Business'>
                <Box display='flex' alignItems='center' gap={1}>
                  <FiberManualRecord fontSize='extrasmall' color='primary' />
                  Business
                </Box>
              </MenuItem>
              <MenuItem value='Family'>
                <Box display='flex' alignItems='center' gap={1}>
                  <FiberManualRecord fontSize='extrasmall' color='warning' /> 
                  Family
                </Box>
              </MenuItem>
              <MenuItem value='Holiday'>
                <Box display='flex' alignItems='center' gap={1}>
                  <FiberManualRecord fontSize='extrasmall' color='success' />
                  Holiday
                </Box>
              </MenuItem>
              <MenuItem value='ETC'>
                <Box display='flex' alignItems='center' gap={1}>
                  <FiberManualRecord fontSize='extrasmall' color='info' />
                  ETC
                </Box>
              </MenuItem>
            </CustomTextField>

            <AppReactDatepicker
              selectsStart
              id='event-start-date'
              endDate={values.endDate}
              selected={values.startDate}
              startDate={values.startDate}
              showTimeSelect={!values.allDay}
              dateFormat={!values.allDay ? 'yyyy-MM-dd hh:mm' : 'yyyy-MM-dd'}
              customInput={<PickersComponent label='Start Date' />}
              onChange={date => date && setValues({ ...values, startDate: new Date(date) })}
              onSelect={handleStartDate}
            />

            <AppReactDatepicker
              selectsEnd
              id='event-end-date'
              endDate={values.endDate}
              selected={values.endDate}
              minDate={values.startDate}
              startDate={values.startDate}
              showTimeSelect={!values.allDay}
              dateFormat={!values.allDay ? 'yyyy-MM-dd hh:mm' : 'yyyy-MM-dd'}
              customInput={<PickersComponent label='End Date' />}
              onChange={date => date && setValues({ ...values, endDate: new Date(date) })}
            />

            <FormControl>
              <FormControlLabel
                label='All Day'
                control={
                  <Switch checked={values.allDay} onChange={e => setValues({ ...values, allDay: e.target.checked })} />
                }
              />
            </FormControl>

            <Box display='flex' flexDirection='column' gap={2}>
              <Controller
                name='requesterType'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    label='Requester Type'
                    value={value}
                    onChange={e => {
                      const newType = e.target.value
                      onChange(newType) // update react-hook-form
                      setRequesterType(newType) // local state for logic
                      setInputValue('')
                      setSearchData([])
                      setSelectedUser(null)
                      setValue('requester', null) // Clear the requester field
                      setValues(prev => ({ ...prev, requester: null }))
                    }}
                    error={!!errors.requesterType}
                    helperText={errors.requesterType ? 'This field is required' : ''}
                  >
                    {requesterTypes.map(type => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <Controller
                name='requester'
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value }, fieldState: { error } }) => (
                  <Autocomplete
                    fullWidth
                    disabled={!requesterType}
                    freeSolo
                    options={searchData}
                    inputValue={inputValue}
                    value={value}
                    getOptionLabel={getOptionLabel}
                    isOptionEqualToValue={(option, value) => {
                      if (!option || !value) return option === value
                      return option.id === value.id && option.type === value.type
                    }}
                    onInputChange={(e, newInputValue) => {
                      setInputValue(newInputValue)
                      if (newInputValue.length >= 3) {
                        handleSearch(newInputValue)
                      } else {
                        // Keep existing data if we're editing and have a selected requester
                        if (!selectedEvent || !value) {
                          setSearchData([])
                        }
                      }
                    }}
                    onChange={(e, newValue) => {
                      onChange(newValue) // update react-hook-form
                      handleSelect(e, newValue) // handle local state updates
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label={`Search ${requesterType || ''} (Name / ID / Mobile)`}
                        error={!!error}
                        helperText={
                          error
                            ? 'This field is required'
                            : !requesterType
                              ? 'Please select requester type first'
                              : inputValue.length > 0 && inputValue.length < 3
                                ? 'Type at least 3 characters to search'
                                : ''
                        }
                      />
                    )}
                    noOptionsText={
                      !requesterType
                        ? 'Please select requester type first'
                        : inputValue.length < 3
                          ? 'Type at least 3 characters to search'
                          : `No ${requesterType.toLowerCase()}s found`
                    }
                  />
                )}
              />
            </Box>

            <CustomTextField
              multiline
              fullWidth
              rows={4}
              label='Description'
              value={values.description}
              onChange={e => setValues({ ...values, description: e.target.value })}
            />

            <div className='flex gap-4'>
              {hasPermission('event_calendar_calendar:edit') && (
                <Button type='submit' variant='contained'>
                  {selectedEvent?.title?.length ? 'Update' : 'Add'}
                </Button>
              )}
            </div>
          </form>
        </Box>
      </ScrollWrapper>
    </Drawer>
  )
}

export default AddEventSidebar
