'use client';

import { useEffect, useState } from 'react';
import {
    Container, TextField, Button, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Paper, Switch, Box,
    MenuItem,
    Grid2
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
import {StarterKit} from '@tiptap/starter-kit';
import {Underline} from '@tiptap/extension-underline';
import {Placeholder} from '@tiptap/extension-placeholder';
import {TextAlign} from '@tiptap/extension-text-align';

import '@/libs/styles/tiptapEditor.css';
import CustomTextField from '@/@core/components/mui/TextField';
import blogCategoryService from '@/services/blog/blogCategoryservice';
import { toast } from 'react-toastify';

export default function UpdateCategory({ categoryId, onClose, onSuccess, categoryData }) {
    console.log("categoryData" + categoryData.name);

    const [sortingNo, setSortingNo] = useState(categoryData.sortingNo);
    const [categoryName, setCategoryName] = useState(categoryData.name);
    const [errors, setErrors] = useState({
        sortingNo: '',
        categoryName: '',
        status: '',
    });
    const [status, setStatus] = useState(categoryData.status);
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

    const [name, setName] = useState('');





    const { getRootProps, getInputProps } = useDropzone({
        onDrop: (acceptedFiles) => {
            setFiles(acceptedFiles);
            console.log('Files dropped:', acceptedFiles);
        },
    });


    const handleRemoveAllFiles = () => {
        setFiles([]);
        console.log('All files removed.');
    };

    const [getcategoty, setGetCategoty] = useState()

    const filteredTags = tags.filter((tag) =>
        tag.name.toLowerCase().includes(search.toLowerCase()) ||
        tag.id.toString().includes(search)
    );



    const handleSubmit = async () => {
        const newErrors = {
            sortingNo: sortingNo ? '' : 'Sorting No is required',
            categoryName: categoryName ? '' : 'Category Name is required',
            status: status ? '' : 'Status is required',
        };

        setErrors(newErrors);

        // if (!newErrors.sortingNo && !newErrors.categoryName && !newErrors.status) {
        console.log('Form submitted!');
        console.log({
            sortingNo,
            categoryName,
            status,
            files,
            editorContent: editor?.getHTML(),
        });

        console.log('categoryId', categoryId)

        const data = {
            sortingNo,
            categoryName,
            status,
            image: files[0]
        }
        const result = await blogCategoryService.updateCategory(categoryId, data)
        console.log('result', result)
        toast.success(result.message)
        onSuccess()
        onClose(false)

    };





    return (
        <div className="">
            <div className='flex gap-4 w-full '>
                {/* Blog Category Form */}
                <Card className='w-full shadow-none'>
                    <CardHeader title="Blog Category" />
                    <CardContent>
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={6} >
                                <TextField
                                    fullWidth
                                    label="Sorting No *"
                                    value={sortingNo}
                                    type="text"
                                    size="small"
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        if (/^\d*$/.test(value)) {
                                            setSortingNo(e.target.value);
                                        }

                                        console.log('Sorting No changed:', value);
                                    }}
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
                                    onChange={(e) => {
                                        setCategoryName(e.target.value);
                                        console.log('Category Name changed:', e.target.value);
                                    }}
                                    error={!!errors.categoryName}
                                    helperText={errors.categoryName}
                                />
                            </Grid>

                            <Grid2 container direction="column">
                                <Grid2 item>
                                    <CustomTextField
                                        select
                                        label="Status"
                                        value={status}
                                        onChange={(e) => {
                                            setStatus(e.target.value);
                                            console.log('Status selected:', e.target.value);
                                        }}
                                        error={!!errors.status}
                                        helperText={errors.status}
                                        sx={{ width: 430, marginLeft: 5, marginTop: 3 }}
                                    >
                                        {/* <MenuItem value="Published">Published</MenuItem> */}
                                        <MenuItem value="INACTIVE">Inactive</MenuItem>
                                        <MenuItem value="ACTIVE">Active</MenuItem>
                                    </CustomTextField>
                                </Grid2>

                                {/* Add vertical spacing with mt */}
                                <Grid2 item mt={14}>
                                    <Box display="flex" gap={4} ml={5}>
                                        <Button
                                            variant="contained"
                                            sx={{ color: 'white' }}
                                            onClick={() => {
                                                console.log('Save button clicked.');
                                                handleSubmit();
                                            }}
                                        >
                                            Save
                                        </Button>
                                    </Box>
                                </Grid2>
                            </Grid2>

                        </Grid>
                    </CardContent>
                </Card>





                {/* Upload Image Section */}
                <Card className='shadow-none'>
                    <CardHeader title="Upload Image" />
                    <CardContent>
                        <div
                            {...getRootProps()}
                            className="border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition"
                        >

                            <input {...getInputProps()} />
                            <Avatar
                                sx={{ width: 8, height: 8, mx: 'auto', mb: 2, bgcolor: 'grey.100' }}
                                variant="rounded"
                            >
                                <i className="tabler tabler-upload" />
                            </Avatar>
                            <Typography variant="h6">Drag and drop your image here</Typography>
                            <Typography variant="body2" color="text.secondary">or</Typography>
                            <Button variant="outlined" size="small" className="mt-2">
                                Browse File
                            </Button>
                        </div>

                        {files.length > 0 && (
                            <List className="mt-4">
                                {files.map((file, i) => (
                                    <ListItem key={i} disablePadding>
                                        {file.name} - {file.size} bytes
                                    </ListItem>
                                ))}
                            </List>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
