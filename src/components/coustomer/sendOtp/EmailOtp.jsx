'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'

// Third-party Imports
import { OTPInput } from 'input-otp'
import classnames from 'classnames'

// Component Imports
import Link from '@components/Link'
import Logo from '@components/layout/shared/Logo'
import EmailOtpService from '@/services/otp/EmailOtp'
// Util Imports
import { getLocalizedUrl } from '@/utils/i18n'


// Style Imports
import styles from '@/libs/styles/inputOtp.module.css'
import Image from 'next/image'
import { toast } from 'react-toastify'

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

const EmailOtp = ({ email, onSuccess, emailOtp, handleEmailOpenOtpModal }) => {
    // States
    console.log('email', email)
    const [otp, setOtp] = useState()

    const HandleEmailOtp = async () => {
        const data = {
            email: email,
            otp: otp
        }
        console.log('data', data)
        try {
            const response = await EmailOtpService.verifyOtp(data)
            console.log('response', response)
            onSuccess(false)
            if (response.success === true) {
                emailOtp(true)
            }

            toast.success(response?.message)
        } catch (error) {
            console.error('Error verifying OTP:', error)
            toast.error('Failed to verify OTP')
        }
    }
    const handleReasendEmailOtp = async (e) => {
        e.preventDefault()
        handleEmailOpenOtpModal()
    }
    // Hooks
    const { lang: locale } = useParams()

    return (
        <Card className='flex flex-col sm:is-[450px] shadow-none'>
            <CardContent className='sm:!p-12'>
                <Link href={getLocalizedUrl('/', locale)} className='flex justify-center mbe-6'>
                    <Image src='/images/MyLogo/SmallLogoHappening.png' alt='Logo' width={80} height={100} priority />
                </Link>
                <div className='flex flex-col gap-1 mbe-6'>
                    <Typography variant='h4'>Two Step Verification </Typography>
                    <Typography>
                        We sent a verification code to your mobile. Enter the code from the mobile in the field below.
                    </Typography>
                    <Typography className='font-medium' color='text.primary'>
                       {email}
                    </Typography>
                </div>
                <form noValidate autoComplete='off' onSubmit={e => e.preventDefault()} className='flex flex-col gap-6'>
                    <div className='flex flex-col gap-2'>
                        <Typography>Type your 6 digit security code</Typography>
                        <OTPInput
                            onChange={setOtp}
                            value={otp ?? ''}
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
                    <Button fullWidth variant='contained' type='submit' onClick={HandleEmailOtp}>
                        Verify
                    </Button>
                    <div className='flex justify-center items-center flex-wrap gap-2'>
                        <Typography>Didn&#39;t get the code?</Typography>
                        <Typography color='primary.main' component={Link} href='/' onClick={e => handleReasendEmailOtp(e)}>
                            Resend
                        </Typography>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}

export default EmailOtp
