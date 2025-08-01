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
  Chip,
} from '@mui/material';
import DialogCloseButton from '@/components/dialogs/DialogCloseButton';
import CustomTextField from '@core/components/mui/TextField';
import ManageKeywordTable from '@/components/keyword/manage-keyword-table';
import Category from '@/services/category/category.service';
import SubCategory from '@/services/category/subCategory.service';
import KeywordService from '@/services/keywords/createKeywordService';
import { toast } from 'react-toastify';
import { useAuth } from '@/contexts/AuthContext';

// --- Start of AI API Integration ---
// Using the environment variable name you specified
const GEMINI_API_KEY = "AIzaSyCz6GT-wec3m3WeTEMLRTF3uLN4dQ1NMKM"; 

const generateKeywordsFromAI = async (categoryName, subcategoryName, userPrompt) => {
  if (!GEMINI_API_KEY) {
    throw new Error('Gemini API Key (NEXT_PUBLIC_GENERATE_KEYWORD) is not configured. Please check your .env.local file.'); 
    //Gemini API AI
  }
  if (!categoryName || !subcategoryName) {
    throw new Error('Category and Subcategory are required for AI keyword generation.');
  }

  // console.log(GEMINI_API_KEY, "GEMINI_API_KEYGEMINI_API_KEY"); // Keep for debugging if needed

  const { GoogleGenerativeAI } = await import('@google/generative-ai');
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); 

  
  const defaultPrompt = `Generate a list of keywords (21-51 words, comma-separated) that are highly relevant to the category "${categoryName}" and subcategory "${subcategoryName}". Consider common search terms, related concepts, and variations. Do not include any introductory or concluding sentences, just the comma-separated keywords. Ensure keywords do not contain special characters like asterisks (*) or quotation marks (").`;
  
  const finalPrompt = userPrompt && userPrompt.trim() !== ''
    ? userPrompt // Use user's prompt if provided
    : defaultPrompt; // Use default if user's prompt is empty

  try {
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();

    const keywords = text
      .split(',')
      .map((keyword) => keyword.trim())
      .filter((keyword) => {
        const cleaned = keyword.replace(/["*]/g, ''); // Remove specified special characters
        return cleaned.length > 0; // Keep only non-empty strings
      })
      .map((keyword) => keyword.replace(/["*]/g, ''))
      .filter((keyword) => keyword.length > 0); // Filter again for any strings that became empty after the second map

    if (keywords.length < 21) {
      console.warn('AI generated fewer than 21 keywords. Consider refining the prompt.');
    }
    if (keywords.length > 51) {
      // Truncate if more than 51 keywords are generated
      return keywords.slice(0, 51); 
    }

    return keywords;
  } catch (error) {
    console.error('Error generating keywords from AI:', error);
    if (error.response && error.response.status === 400 && error.response.errorInfo && error.response.errorInfo.reason === 'API_KEY_INVALID') {
      toast.error('API key not valid. Please check your API key configuration.');
    } else if (error.response && error.response.status === 503) {
      toast.error('The AI model is currently overloaded. Please try again later.');
    } else if (error.message.includes('API Key (NEXT_PUBLIC_GENERATE_KEYWORD) is not configured')) {
        toast.error(error.message); // Specific error for missing API key
    }
    else {
      toast.error('Failed to generate keywords via AI. Please check console for details.');
    }
    return [];
  }
};
// --- End of AI API Integration ---

const ManageKeyword = () => {
  const [formData, setFormData] = useState({
    category: '',
    subcategory: '',
    name: [], // 'name' holds the keywords
    userPrompt: '', // State to hold the user's custom prompt
  });
  const { hasPermission } = useAuth();

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [getkeyword, setgetkeyword] = useState();

  const [loading, setLoading] = useState(false);
  const [openGenderModal, setOpenGenderModal] = useState(false);

  const [errors, setErrors] = useState({
    category: '',
    subcategory: '',
    name: '',
    userPrompt: '', // Error state for user prompt
  });

  const handleKeywordDelete = (keywordToDelete) => {
    setFormData((prev) => ({
      ...prev,
      name: prev.name.filter((k) => k !== keywordToDelete),
    }));
  };

  const getKeywords = async () => {
    const results = await KeywordService.getKeyword();
    setgetkeyword(results.data);
  };

  useEffect(() => {
    getKeywords();
  }, []);

  const handleSave = async () => {
    const newErrors = {
      category: formData.category ? '' : 'Category is required',
      subcategory: formData.subcategory ? '' : 'Subcategory is required',
      name: formData.name.length > 0 ? '' : 'At least one keyword is required',
      userPrompt: '', // No specific validation for prompt on save unless you want to make it required
    };

    setErrors(newErrors);
    const hasError = Object.values(newErrors).some((error) => error !== '');
    if (hasError) return;

    console.log('formData', formData);
    setLoading(true);
    try {
      const result = await KeywordService.addKeyword(formData);
      getKeywords();
      toast.success(result.message);
      setOpenGenderModal(false);
      // Reset form data after successful save
      setFormData({
        category: '',
        subcategory: '',
        name: [],
        userPrompt: '', // Reset user prompt as well
      });
    } catch (error) {
      toast.error('Failed to save keywords.');
      console.error('Error saving keywords:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    const result = await Category.getCategories();
    setCategories(result.data);
  };

  const getSubCategories = async (id) => {
    const result = await SubCategory.getByCategoryId(id);
    setSubCategories(result.data);
  };

  useEffect(() => {
    getCategories();
  }, []);

  const handleGenerateViaAI = async () => {
    // Get selected category and subcategory names
    const selectedCategory = categories.find((cat) => cat._id === formData.category);
    const selectedSubcategory = subCategories.find((subCat) => subCat._id === formData.subcategory);

    if (!selectedCategory || !selectedSubcategory) {
      toast.error('Please select both a Category and a Subcategory first.');
      return;
    }

    setLoading(true);
    try {
      // Pass the userPrompt to the generation function
      const generatedKeywords = await generateKeywordsFromAI(
        selectedCategory.name,
        selectedSubcategory.name,
        formData.userPrompt // Pass the user's prompt here
      );
      setFormData((prev) => ({
        ...prev,
        name: [...new Set([...prev.name, ...generatedKeywords])], // Add new keywords, avoiding duplicates
      }));
      if (generatedKeywords.length > 0) {
        toast.success('Keywords generated successfully via AI!');
      } else {
        toast.info('AI did not generate any keywords based on your prompt or the API returned no results.');
      }
    } catch (error) {
      console.error(error); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Grid container xs={12} className='flex items-center justify-between'>
          <CardHeader title='Keyword List' />
          {hasPermission('keywords_manage:add') && (
            <Button
              variant='contained'
              className=' text-white'
              onClick={() => {
                setOpenGenderModal(true);
                // Clear form and errors when opening modal
                setFormData({
                  category: '',
                  subcategory: '',
                  name: [],
                  userPrompt: '', // Clear user prompt
                });
                setErrors({
                  category: '',
                  subcategory: '',
                  name: '',
                  userPrompt: '', // Clear user prompt error
                });
                setSubCategories([]);
              }}
            >
              Add keyword
            </Button>
          )}
        </Grid>
      </CardContent>

      <Dialog
        open={openGenderModal}
        maxWidth='md' 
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
          <Grid container spacing={6} > 
            <Grid size={{xs:12,md:6}}> 
              <CustomTextField
                select
                fullWidth
                label='Category'
                value={formData.category}
                onChange={(e) => {
                  setFormData({ ...formData, category: e.target.value, subcategory: '' }); 
                  getSubCategories(e.target.value);
                }}
                error={!!errors.category}
                helperText={errors.category}
                SelectProps={{
                  displayEmpty: true,
                  renderValue: (selected) => {
                    if (!selected) {
                      return <span>Select Category</span>;
                    }
                    const selectedItem = categories.find((item) => item._id === selected);
                    return selectedItem ? selectedItem.name : '';
                  },
                }}
              >
                <MenuItem value='' disabled>
                  Select Category
                </MenuItem>
                {Array.isArray(categories) &&
                  categories.map((item) => (
                    <MenuItem key={item?._id} value={item?._id}>
                      {item?.name}
                    </MenuItem>
                  ))}
              </CustomTextField>
            </Grid>

            <Grid size={{xs:12,md:6}}> 
              <CustomTextField
                select
                fullWidth
                label='Sub Category'
                value={formData.subcategory}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                error={!!errors.subcategory}
                helperText={errors.subcategory}
                SelectProps={{
                  displayEmpty: true,
                  renderValue: (selected) => {
                    if (!selected) {
                      return <span>Select Sub Category</span>;
                    }
                    const selectedItem = subCategories.find((item) => item._id === selected);
                    return selectedItem ? selectedItem.name : '';
                  },
                }}
              >
                <MenuItem value='' disabled>
                  Select Sub Category
                </MenuItem>
                {Array.isArray(subCategories) &&
                  subCategories.map((item) => (
                    <MenuItem key={item?._id} value={item?._id}>
                      {item?.name}
                    </MenuItem>
                  ))}
              </CustomTextField>
            </Grid>

            {/* User Prompt Input */}
            <Grid size={{xs:12,md:12}}>
              <CustomTextField
                fullWidth
                label='Custom AI Prompt (Optional)'
                placeholder='e.g., "Generate  keywords for [category] [subcategory] for a tech blog. Focus on long-tail keywords. Exclude brand names."'
                multiline
                rows={3} 
                value={formData.userPrompt}
                onChange={(e) => setFormData({ ...formData, userPrompt: e.target.value })}
                error={!!errors.userPrompt}
                helperText={errors.userPrompt}
              />
              <label htmlFor="" className="text-gray-500 text-sm italic mt-1 block">
                Leave empty for a default keyword generation prompt.
              </label>
            </Grid>

            <Grid size={{xs:12,md:12}}> 
              <Button
                variant='outlined' 
                fullWidth 
                className=' text-primary' 
                onClick={handleGenerateViaAI}
                disabled={loading || !formData.category || !formData.subcategory} 
              >
                {loading ? 'Generating...' : 'Generate Via AI'}
              </Button>
            </Grid>

            <Grid size={{xs:12,md:12}}>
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
                    const split = last.split(',').map((i) => i.trim()).filter(Boolean);
                    setFormData((prev) => ({
                      ...prev,
                      name: [...new Set([...newValue.slice(0, -1), ...split])],
                    }));
                  } else {
                    setFormData((prev) => ({
                      ...prev,
                      name: newValue,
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
                renderInput={(params) => (
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='Keywords'
                    placeholder='Add keywords'
                    error={!!errors.name} 
                    helperText={errors.name} 
                  />
                )}
              />
              <label htmlFor='' className='text-red-500 text-sm italic'>
                Press Enter after each keyword, then click Save.
              </label>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenGenderModal(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleSave} disabled={loading}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <ManageKeywordTable datas={getkeyword} onSuccess={getKeywords} />
    </Card>
  );
};

export default ManageKeyword;
