// React Imports
import { useState } from 'react'

// MUI Imports
import Chip from '@mui/material/Chip'
import MenuItem from '@mui/material/MenuItem'
import Checkbox from '@mui/material/Checkbox'
import ListItemText from '@mui/material/ListItemText'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      width: 250,
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
    }
  }
}

const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder'
]

const SelectMultiple = () => {
  const [personName, setPersonName] = useState([])
  const [personNameNative, setPersonNameNative] = useState([])

  const handleChange = (event) => {
    setPersonName(event.target.value)
  }

  const handleChangeMultipleNative = (event) => {
    const { options } = event.target
    const value = []

    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        value.push(options[i].value)
      }
    }
    setPersonNameNative(value)
  }

  return (
    <div className='flex gap-4 flex-col'>
      <div>
        <CustomTextField
          select
          fullWidth
          label='Default'
          value={personName}
          id='select-multiple-default'
          slotProps={{
            select: {
              MenuProps,
              multiple: true,
              onChange: handleChange
            }
          }}
        >
          {names.map(name => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </CustomTextField>
      </div>
      <div>
        <CustomTextField
          select
          fullWidth
          label='Checkbox'
          value={personName}
          id='demo-multiple-checkbox'
          slotProps={{
            select: {
              multiple: true,
              onChange: handleChange,
              renderValue: selected => selected.join(', ')
            }
          }}
        >
          {names.map(name => (
            <MenuItem key={name} value={name}>
              <Checkbox checked={personName.indexOf(name) > -1} />
              <ListItemText primary={name} />
            </MenuItem>
          ))}
        </CustomTextField>
      </div>
      <div>
        <CustomTextField
          select
          fullWidth
          label='Chip'
          value={personName}
          id='demo-multiple-chip'
          slotProps={{
            select: {
              multiple: true,
              MenuProps,
              onChange: handleChange,
              renderValue: selected => (
                <div className='flex flex-wrap gap-1'>
                  {selected.map(value => (
                    <Chip key={value} label={value} size='small' />
                  ))}
                </div>
              )
            }
          }}
        >
          {names.map(name => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </CustomTextField>
      </div>
      <div>
        <CustomTextField
          select
          fullWidth
          label='Placeholder'
          value={personName}
          slotProps={{
            htmlInput: { 'aria-label': 'Without label' },
            select: {
              MenuProps,
              multiple: true,
              displayEmpty: true,
              onChange: handleChange,
              renderValue: selected => {
                if (selected.length === 0) {
                  return <em>Placeholder</em>
                }

                return selected.join(', ')
              }
            }
          }}
        >
          <MenuItem disabled value=''>
            <em>Placeholder</em>
          </MenuItem>
          {names.map(name => (
            <MenuItem key={name} value={name}>
              {name}
            </MenuItem>
          ))}
        </CustomTextField>
      </div>
      <div>
        <CustomTextField
          select
          fullWidth
          label='Native'
          value={personNameNative}
          slotProps={{
            select: {
              native: true,
              multiple: true,
              onChange: handleChangeMultipleNative,
              inputProps: { id: 'select-multiple-native' }
            }
          }}
        >
          {names.map(name => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </CustomTextField>
      </div>
    </div>
  )
}

export default SelectMultiple
