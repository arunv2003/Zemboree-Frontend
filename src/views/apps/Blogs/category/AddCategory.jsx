'use client'

import { useState } from 'react';
import {
  Container, TextField, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Switch, Box
} from '@mui/material';

import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  Avatar
} from '@mui/material';

import { useDropzone } from 'react-dropzone';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';

import '@/libs/styles/tiptapEditor.css';

export default function BlogCategoryPage() {
  const [sortingNo, setSortingNo] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [errors, setErrors] = useState({
    sortingNo: '',
    categoryName: '',
  });

  const [files, setFiles] = useState([]);
  const [tags, setTags] = useState([
    { id: 1, name: 'Tag 1', status: true },
    { id: 2, name: 'Tag 2', status: false },
  ]);
  const [search, setSearch] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder: 'Write something here...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: '<p>Write here...</p>',
    autofocus: true,
  });

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
    },
  });

  const handleRemoveAllFiles = () => setFiles([]);

  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(search.toLowerCase()) ||
    tag.id.toString().includes(search)
  );

  const handleSubmit = () => {
    const newErrors = {
      sortingNo: sortingNo ? '' : 'Sorting No is required',
      categoryName: categoryName ? '' : 'Category Name is required',
    };

    setErrors(newErrors);

    if (!newErrors.sortingNo && !newErrors.categoryName) {
      console.log('Form submitted!');
      // Submit logic here
    }
  };

  return (
    <div className="p-6">
      <div className='flex gap-4'>
        <Card>
          <CardHeader title="Blog Category" />
          <CardContent>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Sorting No *"
                  value={sortingNo}
                  size="small"
                  onChange={(e) => setSortingNo(e.target.value)}
                  error={!!errors.sortingNo}
                  helperText={errors.sortingNo}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Name *"
                  size="small"
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  error={!!errors.categoryName}
                  helperText={errors.categoryName}
                />
              </Grid>
              <Grid item xs={12} className="flex gap-4 mt-2">
                <Button variant="contained" color="error" onClick={handleSubmit}>
                  Save
                </Button>
                <Button variant="outlined" color="inherit">
                  Cancel
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Card>
          <CardHeader
            title="Upload Image"
            action={
              <Typography color="primary" className="cursor-pointer">
                Add media from URL
              </Typography>
            }
          />
          <CardContent>
            <div
              {...getRootProps()}
              className="border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition"
            >
              <input {...getInputProps()} />
              <Avatar
                sx={{ width: 48, height: 48, mx: 'auto', mb: 2, bgcolor: 'grey.100' }}
                variant="rounded"
              >
                <i className="tabler tabler-upload" />
              </Avatar>
              <Typography variant="h6">Drag and drop your image here</Typography>
              <Typography variant="body2" color="text.secondary">
                or
              </Typography>
              <Button variant="outlined" size="small" className="mt-2">
                Browse File
              </Button>
            </div>

            {files.length > 0 && (
              <>
                <List className="mt-4">
                  {files.map((file, i) => (
                    <ListItem key={i} disablePadding>
                      {file.name} - {file.size} bytes
                    </ListItem>
                  ))}
                </List>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <TableContainer className='mt-3' component={Paper}>
        <Box className="ml-5" display="flex "  gap={2} mt={4}>
          <TextField
            size="small"
            placeholder="Name/Code"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button variant="contained" size="small">Search</Button>
          <Button className='mr-8'
            variant="contained"
            size="small"
            color="primary"
            sx={{ ml: 'auto' }}
          >
            <i className="tabler-add " title="Add Category" /> Add Category
          </Button>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Image</strong></TableCell>
              <TableCell><strong>Sorting No</strong></TableCell>
              <TableCell><strong>Blog Category Name</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>
                <img
                  src="https://via.placeholder.com/50"
                  alt="Category 1"
                  style={{ width: 50, height: 50, objectFit: 'cover' }}
                />
              </TableCell>
              <TableCell>1</TableCell>
              <TableCell>Tech</TableCell>
              <TableCell>
                <Switch checked={true} />
              </TableCell>
              <TableCell>
                <Button size="small">
                  <i className="tabler-edit" />
                </Button>
                <Button size="small" color="error">
                  <i className="tabler-trash" />
                </Button>
              </TableCell>
            </TableRow>

            {false && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No categories found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
