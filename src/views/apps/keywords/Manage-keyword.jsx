'use client';

import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid2';
import {
  Card,
  Button,
  CardHeader,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Autocomplete,
  Chip
} from '@mui/material';


import DialogCloseButton from '@/components/dialogs/DialogCloseButton';
import CustomTextField from '@core/components/mui/TextField';
import ManageKeywordTable from '@/components/keyword/manage-keyword-table';
import Category from '@/services/category/category.service'
import SubCategory from '@/services/category/subCategory.service'



//import category service 

import KeywordService from '@/services/keywords/createKeywordService'
import { toast } from 'react-toastify';
import { useAuth } from '@/contexts/AuthContext';


const ManageKeyword = () => {
  const [formData, setFormData] = useState({
    category: '',
    subcategory: '',
    name: []
  });
  const { hasPermission } = useAuth()
  //name, category, subcategory 
  const [category, setCategory] = useState()
  const [subCategory, setSubCategory] = useState()
  const [getkeyword, setgetkeyword] = useState()


  const [loading, setLoading] = useState(false);
  const [openGenderModal, setOpenGenderModal] = useState(false);

  const [errors, setErrors] = useState({
    category: '',
    subcategory: '',
    name: ''
  });

  const handleKeywordDelete = (keywordToDelete) => {
    setFormData(prev => ({
      ...prev,
      name: prev.name.filter(k => k !== keywordToDelete)
    }));
  };


  const getKeywords = async () => {
    const results = await KeywordService.getKeyword()
    //  console.log(results)
    setgetkeyword(results.data)
  }

  useEffect(() => {
    getKeywords()
  }, [])

  // create keyword
  const handleSave = async () => {
    const newErrors = {
      category: formData.category ? '' : 'Category is required',
      subcategory: formData.subcategory ? '' : 'Subcategory is required',
      name: formData.name.length > 0 ? '' : 'At least one keyword is required'
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(error => error !== '');
    if (hasError) return;

    console.log('formData', formData);

    const result = await KeywordService.addKeyword(formData)
    // console.log(result)
    getKeywords()
    toast.success(result.message)
    setOpenGenderModal(false);
  };

  //category and subcategory

  const getCategory = async () => {
    const result = await Category.getCategories()
    setCategory(result.data)
  }

  const getSubCategory = async (id) => {
    const result = await SubCategory.getByCategoryId(id)
    setSubCategory(result.data)
  }


  useEffect(() => {
    getCategory()
  }, [])



  return (
    <Card>
      <CardContent>
        <Grid container xs={12} className='flex items-center justify-between'>
          <CardHeader title='Keyword List' />
          {hasPermission("keywords_manage:add") && <Button
            variant='contained'
            className=' text-white'
            onClick={() => setOpenGenderModal(true)}
          >
            Add keyword
          </Button>}
        </Grid>
      </CardContent>

      <Dialog
        open={openGenderModal}
        maxWidth='xs'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setOpenGenderModal(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>

        <DialogTitle variant='h4' className='flex gap-2 flex-col'>
          Add Keyword
        </DialogTitle>

        <DialogContent>
          <Grid container spacing={6} className='flex flex-col'>
            <Grid size={{ xs: 12 }} className="w-[400px]">
              <CustomTextField
                select
                fullWidth
                label='Category'
                value={formData.category}
                onChange={e => {
                  setFormData({ ...formData, category: e.target.value })
                  getSubCategory(e.target.value)
                }}
                error={!!errors.category}
                helperText={errors.category}
                SelectProps={{
                  displayEmpty: true,
                  renderValue: (selected) => {
                    if (!selected) {
                      return <span >Select Category</span>;
                    }
                    const selectedItem = category.find((item) => item._id === selected);
                    return selectedItem ? selectedItem.name : '';
                  },
                }}

              >
                <MenuItem value='' disabled>Select Category</MenuItem>
                {Array.isArray(category) &&
                  category.map((item) => (
                    <MenuItem key={item?._id} value={item?._id}>
                      {item?.name}
                    </MenuItem>
                  ))}

              </CustomTextField>
            </Grid>

            <Grid size={{ xs: 12 }} className="w-[400px]">
              <CustomTextField
                select
                fullWidth
                label='Sub Category'
                value={formData.subcategory}
                onChange={e => setFormData({ ...formData, subcategory: e.target.value })}
                error={!!errors.subcategory}
                helperText={errors.subcategory}
                SelectProps={{
                  displayEmpty: true,
                  renderValue: (selected) => {
                    if (!selected) {
                      return <span >Select Sub Category</span>;
                    }
                    const selectedItem = subCategory.find((item) => item._id === selected);
                    return selectedItem ? selectedItem.name : '';
                  },
                }}
              >
                <MenuItem value='' disabled>Select Sub Category</MenuItem>
                {
                  Array.isArray(subCategory) && subCategory.map((item) => (
                    <MenuItem key={item?._id} value={item?._id}>{item?.name}</MenuItem>
                  ))
                }
              </CustomTextField>
            </Grid>

            <Grid item xs={12}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                options={[]}
                value={formData.name}
                onChange={(event, newValue) => {
                  if (!newValue) return;

                  const last = newValue[newValue.length - 1];

                  if (typeof last === 'string' && last.includes(',')) {
                    const split = last
                      .split(',')
                      .map(i => i.trim())
                      .filter(Boolean);

                    setFormData(prev => ({
                      ...prev,
                      name: [...new Set([...newValue.slice(0, -1), ...split])],
                    }));
                  } else {
                    setFormData(prev => ({
                      ...prev,
                      name: newValue
                    }));
                  }
                }}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip
                      key={index}
                      variant='outlined'
                      label={option}
                      {...getTagProps({ index })}
                      onDelete={() => handleKeywordDelete(option)}
                    />
                  ))
                }
                renderInput={params => (
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='Keywords'
                    placeholder='Add keywords'
                    error={!!errors.keywords}
                    helperText={errors.keywords}
                  />
                )}
              /><label htmlFor="" className="text-red-500 text-sm italic">
                Press Enter after each keyword, then click Save.
              </label>

            </Grid>

          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenGenderModal(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <ManageKeywordTable datas={getkeyword} onSuccess={getKeywords} />

    </Card>
  );
};

export default ManageKeyword;
