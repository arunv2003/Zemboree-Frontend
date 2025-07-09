// import UtsavPackages from "@/views/apps/utsav-package/UtsavPackages"
import { ProtectedRoute } from "@/utils/ProtectedRoute"
import VoucherTypeList from "@/views/apps/utsav-package/master/VoucherTypeList"


const VoucherList = () => {
  return <ProtectedRoute permission={"utsav_package_voucher_type_list:view"}><VoucherTypeList /></ProtectedRoute> 
    
  
}

export default VoucherList  
