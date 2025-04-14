import AllUser from '@/views/apps/coustomers/AllUser'
import { getAllUser } from '@/app/server/actions'

const AllUsers = async () => {
  const data = await getAllUser()

  return <AllUser productData={data?.products} />
}

export default AllUsers
