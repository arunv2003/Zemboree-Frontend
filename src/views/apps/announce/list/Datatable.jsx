import React from 'react'

function Datatable({ editid, tableStyles, handleShowOpen, handleEditOpen, deleteAnnounce, currentItems }) {

  return (
    <div className='overflow-x-auto '>
      <table className={tableStyles.table}>
        <thead>
          <tr>
            <th className='p-2'>Title</th>
            <th className='p-2'>Publish Date & Time</th>
            <th className='p-2'>Expiry Date & Time</th>
            <th className='p-2'>Message</th>
            <th className='p-2'>Announced By</th>
            <th className='p-2'>Status</th>
            <th className='p-2'>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentItems.map(item => (
            <tr key={item._id} className='border-b'>
              <td className='p-2'>
                <div>
                  <div className='font-medium'>{item.title}</div>
                </div>
              </td>

              <td className='p-2'>
                <div>
                  <div className='font-medium'>{item.createdAt ? item.createdAt.split('T')[0] : ''}</div>
                </div>
              </td>

              <td className='p-2'>
                <div>
                  <div className='font-medium'> {item.expiryDatetime ? item.expiryDatetime.split('T')[0] : ''}</div>
                </div>
              </td>
              <td className='p-2'>
                <div>
                  <div className='font-medium'>{item.message}</div>
                </div>
              </td>

              <td className='p-2'>
                <div>
                  <div className='font-medium'>{item.Announced_By}</div>
                </div>
              </td>

              <td className='p-2'>
                <div>
                  <div className={`font-medium ${statusStyles[item.status]}`}>{item.status}</div>
                </div>
              </td>

              <td className='px-4 py-2 flex items-center gap-3'>
                <p onClick={() => handleShowOpen(item._id)}>view</p>

                <Pencil
                  className='text-blue-500 cursor-pointer hover:scale-110 transition'
                  onClick={() => {
                    editid(item._id), handleEditOpen()
                  }}
                />
                <Trash2
                  onClick={() => {
                    deleteAnnounce(item._id)
                  }}
                  className='text-red-500 cursor-pointer hover:scale-110 transition'
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* pagination */}
      <div className='my-4 flex justify-end'>
        <PaginationRounded
          count={Math.ceil(GetData.length / itemsPerPage)}
          page={currentPage}
          onChange={(event, value) => setCurrentPage(value)}
        />
      </div>
    </div>
  )
}

export default Datatable
