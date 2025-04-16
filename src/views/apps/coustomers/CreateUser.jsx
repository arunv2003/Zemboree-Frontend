'use client'

import { useState, useEffect } from 'react'

import Link from 'next/link'
import { useParams } from 'next/navigation'

import Image from 'next/image'

import { OTPInput } from 'input-otp'
import classnames from 'classnames'
import {
  Grid,
  Card,
  Button,
  Typography,
  CardHeader,
  CardContent,
  IconButton,
  InputAdornment,
  TextField,
  Dialog,
  DialogActions,
  FormControlLabel,
  Switch
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'

import MenuItem from '@mui/material/MenuItem'

import { getLocalizedUrl } from '@/utils/i18n'
import styles from '@/libs/styles/inputOtp.module.css'
import CustomTextField from '@core/components/mui/TextField'

const FormLayoutsBasic = () => {
  const [isPasswordShown, setIsPasswordShown] = useState(false)
  const [isConfirmPasswordShown, setIsConfirmPasswordShown] = useState(false)
  const [isEmailOtpModalOpen, setIsEmailOtpModalOpen] = useState(false)
  const [isMobileOtpModalOpen, setIsMobileOtpModalOpen] = useState(false)
  const [otp, setOtp] = useState('')
  const [imgSrc, setImgSrc] = useState('/images/avatars/1.png')
  const [fileInput, setFileInput] = useState(null)

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      image: null,
      userId: '',
      name: '',
      email: '',
      VerifiedEmailOtp: false,
      number: '',
      VerifiedMobileOtp: false,
      gender: '',
      occupation: '',
      marriageStatus: '',
      password: '',
      confirmPassword: '',
      interest: [],
      DOB: '',
      Country: '',
      State: '',
      City: '',
      status: '',
      Area: ''
    }
  })

  // Watch all form values
  const formValues = watch()

  useEffect(() => {
    console.log('Current form values:', formValues)
  }, [formValues])

  const Slot = props => {
    return (
      <div className={classnames(styles.slot, { [styles.slotActive]: props.isActive })}>
        {props.char !== null && <div>{props.char}</div>}
        {props.hasFakeCaret && <FakeCaret />}
      </div>
    )
  }

  const FakeCaret = () => {
    return (
      <div className={styles.fakeCaret}>
        <div className='w-px h-5 bg-textPrimary' />
      </div>
    )
  }

  const { lang: locale } = useParams()
  const password = watch('password')

  const onSubmit = data => {
    console.log('Form submitted with data:', data)

    // Here you would typically send the data to your API
  }

  const handleOtpSubmit = type => {
    console.log(`${type} OTP submitted:`, otp)

    if (type === 'email') {
      handleCloseEmailOtpModal()
      control._formValues.VerifiedEmailOtp = true
    } else {
      handleCloseMobileOtpModal()
      control._formValues.VerifiedMobileOtp = true
    }
  }

  const handleOpenEmailOtpModal = () => setIsEmailOtpModalOpen(true)

  const handleCloseEmailOtpModal = () => {
    setIsEmailOtpModalOpen(false)
    setOtp('')
  }

  const handleOpenMobileOtpModal = () => setIsMobileOtpModalOpen(true)

  const handleCloseMobileOtpModal = () => {
    setIsMobileOtpModalOpen(false)
    setOtp('')
  }

  const handleFileInputChange = file => {
    const reader = new FileReader()
    const { files } = file.target

    if (files && files.length !== 0) {
      reader.onload = () => {
        setImgSrc(reader.result)
        setFileInput(files[0])
      }

      reader.readAsDataURL(files[0])
    }
  }

  const handleFileInputReset = () => {
    setFileInput(null)
    setImgSrc('/images/avatars/1.png')
  }

  return (
    <Card>
      <CardHeader title='Create User' />
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={12}>
            <Grid item xs={6}>
              <Controller
                name='userId'
                control={control}
                rules={{ required: 'User ID is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='User ID'
                    placeholder='Enter user ID'
                    helperText={errors.userId?.message}
                    error={!!errors.userId}
                  />
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='name'
                control={control}
                rules={{ required: 'Name is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Name'
                    placeholder='John Doe'
                    helperText={errors.name?.message}
                    error={!!errors.name}
                  />
                )}
              />
            </Grid>

            {/* Email and OTP */}
            <Grid item xs={4}>
              <Controller
                name='email'
                control={control}
                rules={{
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type='email'
                    label='Email'
                    placeholder='johndoe@gmail.com'
                    helperText={errors.email?.message}
                    error={!!errors.email}
                  />
                )}
              />
              <Button variant='text' className='mt-2' onClick={handleOpenEmailOtpModal}>
                Send OTP
              </Button>
            </Grid>

            <Grid item xs={2} className='mt-2.5'>
              <Controller
                name='VerifiedEmailOtp'
                control={control}
                render={({ field }) => (
                  <FormControlLabel control={<Switch {...field} checked={field.value} />} label='Verified' />
                )}
              />
            </Grid>

            {/* Mobile and OTP */}
            <Grid item xs={4}>
              <Controller
                name='number'
                control={control}
                rules={{
                  required: 'Number is required',
                  pattern: {
                    value: /^[0-9+\s]+$/,
                    message: 'Invalid phone number'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    type='tel'
                    label='Mobile Number'
                    placeholder='+91 0000000000'
                    helperText={errors.number?.message}
                    error={!!errors.number}
                  />
                )}
              />
              <Button variant='text' className='mt-2' onClick={handleOpenMobileOtpModal}>
                Send OTP
              </Button>
            </Grid>

            <Grid item xs={2} className='mt-2.5'>
              <Controller
                name='VerifiedMobileOtp'
                control={control}
                render={({ field }) => (
                  <FormControlLabel control={<Switch {...field} checked={field.value} />} label='Verified' />
                )}
              />
            </Grid>

            {/* Marital Status */}
            <Grid item xs={6}>
              <Controller
                name='marriageStatus'
                control={control}
                rules={{ required: 'Marital status is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Marital Status'
                    error={!!errors.marriageStatus}
                    helperText={errors.marriageStatus?.message}
                  >
                    <MenuItem value='Married'>Married</MenuItem>
                    <MenuItem value='Unmarried'>Unmarried</MenuItem>
                    <MenuItem value='Divorced'>Divorced</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='interest'
                control={control}
                rules={{ required: 'Interest is required' }}
                render={({ field }) => (
                  <TextField
                    select
                    fullWidth
                    label='Interest'
                    SelectProps={{
                      multiple: true,
                      value: field.value || [],
                      onChange: event => field.onChange(event.target.value)
                    }}
                    error={!!errors.interest}
                    helperText={errors.interest?.message}
                  >
                    <MenuItem value='study'>Study</MenuItem>
                    <MenuItem value='reading'>Book Reading</MenuItem>
                    <MenuItem value='speaking'>Speaking</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='occupation'
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Occupation'
                    error={!!errors.occupation}
                    helperText={errors.occupation?.message}
                  >
                    <MenuItem value='Farmer'>Farmer</MenuItem>
                    <MenuItem value='Teacher'>Teacher</MenuItem>
                    <MenuItem value='Businessman'>Businessman</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='DOB'
                control={control}
                rules={{ required: 'Date of Birth is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Date of Birth'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.DOB}
                    helperText={errors.DOB?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <Controller
                name='Country'
                control={control}
                rules={{ required: 'Country is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Country'
                    error={!!errors.Country}
                    helperText={errors.Country?.message}
                  >
                    <MenuItem value='India'>India</MenuItem>
                    <MenuItem value='Nepal'>Nepal</MenuItem>
                    <MenuItem value='China'>China</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <Controller
                name='State'
                control={control}
                rules={{ required: 'State is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='State'
                    error={!!errors.State}
                    helperText={errors.State?.message}
                  >
                    <MenuItem value='UP'>UP</MenuItem>
                    <MenuItem value='Bihar'>Bihar</MenuItem>
                    <MenuItem value='Delhi'>Delhi</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <Controller
                name='City'
                control={control}
                rules={{ required: 'City is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='City'
                    error={!!errors.City}
                    helperText={errors.City?.message}
                  >
                    <MenuItem value='Lucknow'>Lucknow</MenuItem>
                    <MenuItem value='Gorkhapur'>Gorkhapur</MenuItem>
                    <MenuItem value='Agra'>Agra</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <Controller
                name='Area'
                control={control}
                rules={{ required: 'Area is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Area'
                    error={!!errors.Area}
                    helperText={errors.Area?.message}
                  >
                    <MenuItem value='Gomti Nagar'>Gomti Nagar</MenuItem>
                    <MenuItem value='Chihat'>Chihat</MenuItem>
                    <MenuItem value='Kamta'>Kamta</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            {/* Image Upload */}
            <Grid item xs={6}>
              <Controller
                name='image'
                control={control}
                render={({ field }) => (
                  <div className='flex max-sm:flex-col items-center gap-6'>
                    <img height={100} width={100} className='rounded' src={imgSrc} alt='Profile' />

                    <div className='flex flex-grow flex-col gap-4'>
                      <div className='flex flex-col sm:flex-row gap-4'>
                        <Button component='label' variant='contained' htmlFor='account-settings-upload-image'>
                          Upload Photo
                          <TextField
                            type='file'
                            inputProps={{
                              accept: 'image/png, image/jpeg',
                              id: 'account-settings-upload-image',
                              style: { display: 'none' }
                            }}
                            onChange={e => {
                              const file = e.target.files?.[0]

                              if (file) {
                                const reader = new FileReader()

                                reader.onload = () => {
                                  setImgSrc(reader.result)
                                  field.onChange(file) // Update form value with File object
                                }

                                reader.readAsDataURL(file)
                              }
                            }}
                            sx={{ display: 'none' }} // Hide the TextField completely
                          />
                        </Button>

                        <Button
                          variant='tonal'
                          color='secondary'
                          onClick={() => {
                            setImgSrc('/images/avatars/1.png')
                            field.onChange(null) // Reset form value
                          }}
                        >
                          Reset
                        </Button>
                      </div>
                      <Typography variant='body2'>Allowed JPG, GIF or PNG. Max size of 800K</Typography>
                    </div>
                  </div>
                )}
              />
            </Grid>

            {/* Gender */}
            <Grid item xs={6}>
              <Typography variant='body2'>Gender</Typography>
              <div className='flex gap-4'>
                {['Male', 'Female', 'Other'].map(value => (
                  <label key={value} className='flex items-center gap-2'>
                    <input type='radio' value={value} {...register('gender', { required: 'Gender is required' })} />
                    {value}
                  </label>
                ))}
              </div>
              {errors.gender && <p className='text-red-500 text-xs mt-1'>{errors.gender.message}</p>}
            </Grid>

            {/* Password */}
            <Grid item xs={6}>
              <Controller
                name='password'
                control={control}
                rules={{
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters'
                  },
                  pattern: {
                    value: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/,
                    message: 'Must contain letters, numbers & symbols'
                  }
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Password'
                    type={isPasswordShown ? 'text' : 'password'}
                    error={!!errors.password}
                    helperText={errors.password?.message || 'Use 8+ characters with letters, numbers & symbols'}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton onClick={() => setIsPasswordShown(prev => !prev)}>
                            <i className={isPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
            </Grid>

            {/* Confirm Password */}
            <Grid item xs={6}>
              <Controller
                name='confirmPassword'
                control={control}
                rules={{
                  required: 'Please confirm your password',
                  validate: value => value === password || 'The passwords do not match'
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label='Confirm Password'
                    type={isConfirmPasswordShown ? 'text' : 'password'}
                    error={!!errors.confirmPassword}
                    helperText={errors.confirmPassword?.message}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <IconButton onClick={() => setIsConfirmPasswordShown(prev => !prev)}>
                            <i className={isConfirmPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                  />
                )}
              />
            </Grid>

            {/* InActive Toggle */}
            <Grid item xs={2}>
              <p className='text-xs'>Status</p>
              <Controller
                name='status'
                control={control}
                render={({ field }) => (
                  <FormControlLabel control={<Switch {...field} checked={field.value} />} label='Inactive' />
                )}
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} className='flex items-center justify-center'>
              <Button type='submit' variant='contained'>
                Submit Form
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>

      {/* Email OTP Modal */}
      <Dialog open={isEmailOtpModalOpen} onClose={handleCloseEmailOtpModal}>
        <Card className='flex flex-col sm:is-[450px]'>
          <CardContent className='sm:!p-12'>
            <Link href={getLocalizedUrl('/', locale)} className='flex justify-center mbe-6'>
              <Image src='/images/MyLogo/SmallLogoHappening.png' alt='Logo' width={80} height={100} priority />
            </Link>
            <div className='flex flex-col gap-1 mbe-6'>
              <Typography variant='h4'>OTP For Email Verification</Typography>
              <Typography>We sent a verification code to your Email. Enter it below.</Typography>
              <Typography className='font-medium' color='text.primary'>
                ******gmail.com
              </Typography>
            </div>
            <form
              noValidate
              autoComplete='off'
              onSubmit={e => {
                e.preventDefault()
                handleOtpSubmit('email')
              }}
              className='flex flex-col gap-6'
            >
              <div className='flex flex-col gap-2'>
                <Typography>Type your 6 digit security code</Typography>
                <OTPInput
                  onChange={setOtp}
                  value={otp}
                  maxLength={6}
                  containerClassName='flex items-center'
                  render={({ slots }) => (
                    <div className='flex items-center justify-between w-full gap-4'>
                      {slots.slice(0, 6).map((slot, idx) => (
                        <Slot key={idx} {...slot} />
                      ))}
                    </div>
                  )}
                />
              </div>
              <Button fullWidth variant='contained' type='submit'>
                Verify my Email
              </Button>
              <div className='flex justify-center items-center flex-wrap gap-2'>
                <Typography>Didn&#39;t get the code?</Typography>
                <Typography color='primary.main' component={Link} href='/' onClick={e => e.preventDefault()}>
                  Resend
                </Typography>
              </div>
            </form>
          </CardContent>
        </Card>
        <DialogActions>
          <Button onClick={handleCloseEmailOtpModal}>Cancel</Button>
        </DialogActions>
      </Dialog>

      {/* Mobile OTP Modal */}
      <Dialog open={isMobileOtpModalOpen} onClose={handleCloseMobileOtpModal}>
        <Card className='flex flex-col sm:is-[450px]'>
          <CardContent className='sm:!p-12'>
            <Link href={getLocalizedUrl('/', locale)} className='flex justify-center mbe-6'>
              <Image src='/images/MyLogo/SmallLogoHappening.png' alt='Logo' width={80} height={100} priority />
            </Link>
            <div className='flex flex-col gap-1 mbe-6'>
              <Typography variant='h4'>OTP For Number Verification</Typography>
              <Typography>We sent a verification code to your mobile. Enter it below.</Typography>
              <Typography className='font-medium' color='text.primary'>
                ******1234
              </Typography>
            </div>
            <form
              noValidate
              autoComplete='off'
              onSubmit={e => {
                e.preventDefault()
                handleOtpSubmit('mobile')
              }}
              className='flex flex-col gap-6'
            >
              <div className='flex flex-col gap-2'>
                <Typography>Type your 6 digit security code</Typography>
                <OTPInput
                  onChange={setOtp}
                  value={otp}
                  maxLength={6}
                  containerClassName='flex items-center'
                  render={({ slots }) => (
                    <div className='flex items-center justify-between w-full gap-4'>
                      {slots.slice(0, 6).map((slot, idx) => (
                        <Slot key={idx} {...slot} />
                      ))}
                    </div>
                  )}
                />
              </div>
              <Button fullWidth variant='contained' type='submit'>
                Verify my Number
              </Button>
              <div className='flex justify-center items-center flex-wrap gap-2'>
                <Typography>Didn&#39;t get the code?</Typography>
                <Typography color='primary.main' component={Link} href='/' onClick={e => e.preventDefault()}>
                  Resend
                </Typography>
              </div>
            </form>
          </CardContent>
        </Card>
        <DialogActions>
          <Button onClick={handleCloseMobileOtpModal}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default FormLayoutsBasic
