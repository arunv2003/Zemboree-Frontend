'use client'

import React, { useState, useEffect } from 'react'
// Import ICONS 
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  Box,
  Typography,
  CardHeader,
} from '@mui/material'

const BlogTable = () => {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    // SetTables
    const fetchBlogs = () => {
      const sampleBlogs = [
        { id: 1, title: 'First Blog', creator: 'Alice', category: 'Technology', status: 'Published' },
        { id: 2, title: 'Second Blog', creator: 'Bob', category: 'Health', status: 'Scheduled' },
        { id: 3, title: 'Third Blog', creator: 'Charlie', category: 'Lifestyle', status: 'Inactive' },
      ]
      setBlogs(sampleBlogs)
    }

    fetchBlogs()
  }, [])
//   Edit Functions

  const handleEdit = (id) => {
    console.log(`Edit blog with ID: ${id}`)
  }

  const handleDelete = (id) => {
    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id))
    console.log(`Deleted blog with ID: ${id}`)
  }

  const handleNewBlog = () => {
    console.log('Redirect to create new blog page')
    // You can navigate or open a modal here
  }

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          <CardHeader title="Blog List" />
        </Typography>
        {/* <Button variant="contained" color="primary" onClick={handleNewBlog}>
          + New Blog
        </Button> */}
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>#</TableCell>
              <TableCell>Creator</TableCell>
              <TableCell>Title</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {blogs.map((blog, index) => (
              <TableRow key={`blog-${blog.id}`}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{blog.creator}</TableCell>
                <TableCell>{blog.title}</TableCell>
                <TableCell>{blog.category}</TableCell>
                <TableCell>{blog.status}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(blog.id)}>
                    <i className="tabler-edit" />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(blog.id)}>
                    <i className="tabler-trash" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

export default BlogTable
