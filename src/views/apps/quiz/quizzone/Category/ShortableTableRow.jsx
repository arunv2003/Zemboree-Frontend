'use client'
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TableRow, TableCell, Avatar } from '@mui/material';
import { Pencil } from 'lucide-react';

export function SortableTableRow({ id, row, handleEditOpen }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
        backgroundColor: isDragging ? 'rgba(0, 0, 0, 0.05)' : 'inherit',
    };

    return (
        <TableRow
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className='border-b'
        >
            <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                <div className='font-medium'>{row.sort_id}</div>
            </TableCell>
            <TableCell className='p-2'>{row.categoryName}</TableCell>
            <TableCell className='p-2'>
                <Avatar src={`${process.env.NEXT_PUBLIC_URL}/uploads/${row.icon}`} alt='' />
            </TableCell>
            <TableCell className='p-2'>{row.isPremium ? 'Yes' : 'No'}</TableCell>
            <TableCell className='p-2'>{row.coins}</TableCell>
            <TableCell className='p-2'>{row.totalQuestion}</TableCell>
            <TableCell className='p-2'>
                <Pencil
                    onClick={() => handleEditOpen()}
                    className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                />
            </TableCell>
        </TableRow>
    );
}
