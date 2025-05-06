'use client'

import { useEffect, useState } from 'react'
import Papa from 'papaparse'
import {
  Card,
  Button,
  Typography,
  MenuItem,
  Box
} from '@mui/material'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@/@core/components/mui/TextField'

import Category from '@/services/category/category.service'
import SubCategory from '@/services/category/subCategory.service'
import Keyword from '@/services/keywords/createKeywordService'
import { toast } from 'react-toastify'

export default function ImportKeyword() {
  const [formData, setFormData] = useState({
    category: '',
    subcategory: ''
  })

  const [file, setFile] = useState(null)
  const [parsedData, setParsedData] = useState([])
  const [category, setCategory] = useState([])
  const [subcategory, setSubCategory] = useState([])

  const handleFileUpload = () => {
    if (!file || !formData.category || !formData.subcategory) {
      alert('Please select a file and choose both category and subcategory.')
      return
    }
  
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const CSV_Value = results.data
        const formDatas = new FormData()
        const namesArray = [] // This will hold all names
  
        // Loop through CSV data to collect names
        CSV_Value.forEach((item) => {
          if (item.name) {
            namesArray.push(item.name)
            // Append the data to FormData (individual entries)
            formDatas.append('name', item.name)
          }
        })
  
        // Add category and subcategory to FormData
        formDatas.append('category', formData.category)
        formDatas.append('subcategory', formData.subcategory)
  
        // Create the consolidated data object for logging
        const dataObject = {
          category: formData.category,
          subcategory: formData.subcategory,
          name: namesArray
        }
        try {
          const result= await Keyword.addKeyword(dataObject)
          toast.success(result.message)
        } catch (error) {
          console.error('Upload failed:', error)
        }
      },
      error: (error) => {
        console.error('Error parsing CSV:', error)
      }
    })
  }
  
  


  const getCategories = async () => {
    const result = await Category.getCategories()
    setCategory(result.data)
  }

  const getSubCategories = async (id) => {
    const result = await SubCategory.getByCategoryId(id)
    setSubCategory(result.data)
  }

  useEffect(() => {
    getCategories()
  }, [])

  return (
    <Card className="min-h-screen p-8">
      <Grid container spacing={4}>
        <Grid size={{xs:12}}>
          <Typography variant="h5" className="font-semibold text-gray-800">
            Import CSV Keyword File
          </Typography>
        </Grid>

        <Grid size={{xs:3}}>
          <CustomTextField
            fullWidth
            type="file"
            label="Choose CSV File"
            inputProps={{ accept: '.csv,.txt' }}
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            variant="outlined"
            className="bg-white rounded"
          />
        </Grid>

        <Grid size={{xs:2}}>
          <CustomTextField
            select
            fullWidth
            label="Select Category"
            value={formData.category}
            onChange={(e) => {
              const selectedCategory = e.target.value
              setFormData({ ...formData, category: selectedCategory })
              getSubCategories(selectedCategory)
            }}
          >
            <MenuItem value="" disabled>
              Select Category
            </MenuItem>
            {category.map((item) => (
              <MenuItem key={item._id} value={item._id}>
                {item.name}
              </MenuItem>
            ))}
          </CustomTextField>
        </Grid>

        <Grid size={{xs:2}}>
          <CustomTextField
            select
            fullWidth
            label="Select Subcategory"
            value={formData.subcategory}
            onChange={(e) =>
              setFormData({ ...formData, subcategory: e.target.value })
            }
          >
            <MenuItem value="" disabled>
              Select Subcategory
            </MenuItem>
            {subcategory.map((item) => (
              <MenuItem key={item._id} value={item._id}>
                {item.name}
              </MenuItem>
            ))}
          </CustomTextField>
        </Grid>

        <Grid size={{xs:5}} className="mt-4 pl-10">
          <Box display="flex" gap={2}>
            <Button
              variant="contained"
              fullWidth
              className="bg-[#7367F0]"
              onClick={handleFileUpload}
            >
              Upload File
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => {
                const link = document.createElement('a')
                link.href = '/semplefile/semplefile.csv'
                link.download = 'semplefile.csv'
                link.click()
              }}
            >
              Download Sample
            </Button>
          </Box>
        </Grid>

        <Grid xs={12}>
          <Typography variant="h6" className="text-pink-600 font-bold mb-3">
            How to convert CSV into Unicode (for non-English)
          </Typography>
          <ol className="list-decimal ml-6 text-sm text-gray-700 space-y-1">
            <li>Fill the data in Excel using our format.</li>
            <li>Save as <strong>Unicode Text (*.txt)</strong>.</li>
            <li>Open the .txt file in Notepad.</li>
            <li>Replace tab characters (<code>\t</code>) with commas (,).</li>
            <li>Save the file as UTF-8 encoded text with .txt extension.</li>
            <li>Rename the file extension from .txt to .csv.</li>
            <li>You can now import the file above.</li>
          </ol>
          <Typography className="text-blue-600 mt-4 underline text-sm cursor-pointer">
            For more info
          </Typography>
        </Grid>
      </Grid>
    </Card>
  )
}
