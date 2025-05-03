// Next Imports
import { useParams } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'
import CustomChip from '@core/components/mui/Chip'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'
// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import { useAuth } from '@/contexts/AuthContext'

const RenderExpandIcon = ({ open, transitionDuration }) => (
  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
    <i className='tabler-chevron-right' />
  </StyledVerticalNavExpandIcon>
)

const VerticalMenu = ({ dictionary, scrollMenu }) => {
  // Hooks
  const theme = useTheme()
  const verticalNavOptions = useVerticalNav()
  const params = useParams()
  const {hasPermission} = useAuth()

  // Vars
  const { isBreakpointReached, transitionDuration } = verticalNavOptions
  const { lang: locale } = params
  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  return (
    // eslint-disable-next-line lines-around-comment
    /* Custom scrollbar instead of browser scroll, remove if you want browser scroll only */
    <ScrollWrapper
      {...(isBreakpointReached
        ? {
          className: 'bs-full overflow-y-auto overflow-x-hidden',
          onScroll: container => scrollMenu(container, false)
        }
        : {
          options: { wheelPropagation: false, suppressScrollX: true },
          onScrollY: container => scrollMenu(container, true)
        })}
    >
      {/* Incase you also want to scroll NavHeader to scroll with Vertical Menu, remove NavHeader from above and paste it below this comment */}
      {/* Vertical Menu */}
      <Menu
        popoutMenuOffset={{ mainAxis: 23 }}
        menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
        renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
        renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
        menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
      >
        {/* Start Dashboard side bar */}
        <MenuItem icon={<i className='tabler-smart-home' />} href={`/${locale}/dashboards/crm`}>
          {'Dashboard'}
        </MenuItem>
        {/*  End Dashboard side bar */}

        {/* Start Listing Sidebar */}
        <SubMenu label='Listing' icon={<i className='tabler-shopping-cart' />}>
          <MenuItem href={`/${locale}/apps/listing/all-listing`}>All Listing</MenuItem>
          <MenuItem href={`/${locale}/apps/listing/update-listing`}>Update Listing</MenuItem>
          <MenuItem href={`/${locale}/apps/listing/add-listing`}>Add Listing</MenuItem>

          <SubMenu label='Masters'>
            <SubMenu label='Location'>
              <MenuItem href={`/${locale}/apps/listing/masters/location`}>Country List</MenuItem>
              <MenuItem href={`/${locale}/apps/listing/masters/location/states`}>State List</MenuItem>
              <MenuItem href={`/${locale}/apps/listing/masters/location/cities`}>City List</MenuItem>
              <MenuItem href={`/${locale}/apps/listing/masters/location/areas`}>Area List</MenuItem>
            </SubMenu>

            <SubMenu label='Business Category'>
              <MenuItem href={`/${locale}/apps/listing/masters/view-category`}>Category List</MenuItem>
              <MenuItem href={`/${locale}/apps/listing/masters/view-subcategory`}>Sub Category List</MenuItem>
            </SubMenu>
            <MenuItem href={`/${locale}/apps/listing/masters/business-nature`}>Nature Of Business</MenuItem>
            <MenuItem href={`/${locale}/apps/listing/masters/business-legal`}>Business Legal Status</MenuItem>
            <MenuItem href={`/${locale}/apps/listing/masters/document-kyc`}>KYC Document Type</MenuItem>
            <MenuItem href={`/${locale}/apps/listing/masters/number-of-employee`}>Number Of Employee</MenuItem>
            <MenuItem href={`/${locale}/apps/listing/masters/banker-name`}>Banker Name</MenuItem>
            <MenuItem href={`/${locale}/apps/listing/masters/gst-turnover`}>Business GST Turnover</MenuItem>
          </SubMenu>

          <MenuItem href={`/${locale}/apps/listing/listing-approval`}>Listing Approval</MenuItem>
        </SubMenu>
        {/* End Listing Sidebar */}


        {/* Start Blog Page */}
        <SubMenu label='Blog' icon={<i className='tabler-notes' />}>
          {/* <MenuItem icon={<i className="custom-blog-icon" />} href={`/${locale}/apps/blogs/add-blog`}>
            {'Add Blog'}
          </MenuItem> */}
          <SubMenu label='Master'>
            <MenuItem icon={<i className="custom-blog-icon" />} href={`/${locale}/apps/blogs/category`}>
              {'Category'}
            </MenuItem>

            <MenuItem icon={<i className="custom-blog-icon" />} href={`/${locale}/apps/blogs/masters`}>
              {'Tag'}
            </MenuItem>
          </SubMenu>
          <MenuItem icon={<i className="custom-blog-icon" />} href={`/${locale}/apps/blogs/blog-list`}>
            {'Blog List'}
          </MenuItem>

        </SubMenu>

        {/* End Blog Page */}


        <SubMenu label={'Roles and Admins'} icon={<i className='tabler-lock' />}>
          <MenuItem href={`/${locale}/apps/roles`}>{dictionary['navigation'].roles}</MenuItem>
          <MenuItem href={`/${locale}/apps/admins`}>{'Admins'}</MenuItem>
        </SubMenu>

        {/* bug menu start */}
        <SubMenu label={'Bug'} icon={<i className='tabler-bug' />}>
          <MenuItem href={`/${locale}/apps/bug/list`}>Bug List</MenuItem>
          <MenuItem href={`/${locale}/apps/bug/category`}>Bug Category</MenuItem>
        </SubMenu>
        {/* bug menu end */}
        {/* follow up start */}
        <SubMenu label={'Follow Up'} icon={<i className='tabler-user-check' />}>
          <MenuItem href={`/${locale}/apps/followup/master`}>Master</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/all-meetings`}>All Meeting</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/all-calls`}>All Calls</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/scheduled-meetings`}>Scheduled Meeting</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/scheduled-calls`}>Scheduled Calls</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/meeting-report`}>Meeting Report</MenuItem>
          <MenuItem href={`/${locale}/apps/followup/call-report`}>Call Report</MenuItem>
        </SubMenu >
        {/* follow up end */}

        {/* employee start */}
        <SubMenu label={'Employee'} icon={<i className='tabler-user-check' />}>
          <MenuItem href={`/${locale}/apps/employee/master`}>Master</MenuItem>
          {hasPermission('employees:view') && <MenuItem href={`/${locale}/apps/employee/all-employees`}>All Employees</MenuItem>}
        </SubMenu>
        {/* employee end */}
        <MenuItem
          href={`/${locale}/apps/todo`}
          icon={<i className='tabler-checklist' />}
          exactMatch={false}
          activeUrl='/apps/todo'
        >
          {'Todo'}
        </MenuItem>
        {hasPermission('role:view') &&<MenuItem
          href={`/${locale}/apps/role`}
          icon={<i className='tabler-checklist' />}
          exactMatch={false}
          activeUrl='/apps/role'
        >
          {'Role and Permission'}
        </MenuItem>}


        <SubMenu label={'User'} icon={<i className='tabler-users' />}>
          <MenuItem href={`/${locale}/apps/coustomers/createUser`}>{'Create User'}</MenuItem>
          <MenuItem href={`/${locale}/apps/coustomers/alluser`}>{'All User'}</MenuItem>
          <SubMenu label={'Masters'}>
            <MenuItem href={`/${locale}/apps/coustomers/Master/userInterests`}>{'Interest'}</MenuItem>
            <MenuItem href={`/${locale}/apps/coustomers/Master/userGender`}>{'Gender'}</MenuItem>
            <MenuItem href={`/${locale}/apps/coustomers/Master/occupation`}>{'Occupation'}</MenuItem>
            <MenuItem href={`/${locale}/apps/coustomers/Master/marritalStatus`}>{'Marrital Status'}</MenuItem>
          </SubMenu>
        </SubMenu> 

        <SubMenu label={'Keywords'} icon={<i className='tabler-tags' />}>
          <MenuItem href={`/${locale}/apps/keywords/manage-keyword`}>{'Manage Keyword'}</MenuItem>
          <MenuItem href={`/${locale}/apps/keywords/import-keyword`}>{'Import Keyword'}</MenuItem>
          <MenuItem href={`/${locale}/apps/keywords/keyword-report`}>{'Report'}</MenuItem>
          <Menu href={`/${locale}/apps/keywords/import-singleKeyword`}></Menu>
        </SubMenu>


      </Menu>
    </ScrollWrapper >
  )
}
export default VerticalMenu
