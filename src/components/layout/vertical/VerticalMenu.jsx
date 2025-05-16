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

        {/*  Start Ecommerce side bar */}
        <SubMenu label={dictionary['navigation'].eCommerce} icon={<i className='tabler-shopping-cart' />}>
          {/* <MenuItem href={`/${locale}/apps/ecommerce/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem> */}
          <SubMenu label={dictionary['navigation'].products}>
            <MenuItem href={`/${locale}/apps/ecommerce/products/list`}>{dictionary['navigation'].list}</MenuItem>
            <MenuItem href={`/${locale}/apps/ecommerce/products/add`}>{dictionary['navigation'].add}</MenuItem>
            <MenuItem href={`/${locale}/apps/ecommerce/products/category`}>
              {dictionary['navigation'].category}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].orders}>
            <MenuItem href={`/${locale}/apps/ecommerce/orders/list`}>{dictionary['navigation'].list}</MenuItem>
            <MenuItem
              href={`/${locale}/apps/ecommerce/orders/details/5434`}
              exactMatch={false}
              activeUrl='/apps/ecommerce/orders/details'
            >
              {dictionary['navigation'].details}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].customers}>
            <MenuItem href={`/${locale}/apps/ecommerce/customers/list`}>{dictionary['navigation'].list}</MenuItem>
            <MenuItem
              href={`/${locale}/apps/ecommerce/customers/details/879861`}
              exactMatch={false}
              activeUrl='/apps/ecommerce/customers/details'
            >
              {dictionary['navigation'].details}
            </MenuItem>
          </SubMenu>
          <MenuItem href={`/${locale}/apps/ecommerce/manage-reviews`}>
            {dictionary['navigation'].manageReviews}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/ecommerce/referrals`}>{dictionary['navigation'].referrals}</MenuItem>
          <MenuItem href={`/${locale}/apps/ecommerce/settings`}>{dictionary['navigation'].settings}</MenuItem>
        </SubMenu>
        {/*  End Ecommerce side bar */}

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

        {/* <SubMenu label={dictionary['navigation'].frontPages} icon={<i className='tabler-files' />}>
          <MenuItem href='/front-pages/landing-page' target='_blank'>
            {dictionary['navigation'].landing}
          </MenuItem>
          <MenuItem href='/front-pages/pricing' target='_blank'>
            {dictionary['navigation'].pricing}
          </MenuItem>
          <MenuItem href='/front-pages/payment' target='_blank'>
            {dictionary['navigation'].payment}
          </MenuItem>
          <MenuItem href='/front-pages/checkout' target='_blank'>
            {dictionary['navigation'].checkout}
          </MenuItem>
          <MenuItem href='/front-pages/help-center' target='_blank'>
            {dictionary['navigation'].helpCenter}
          </MenuItem>
        </SubMenu>
        {/* <MenuSection label={dictionary['navigation'].appsPages}> */}

        <SubMenu label={dictionary['navigation'].academy} icon={<i className='tabler-school' />}>
          <MenuItem href={`/${locale}/apps/academy/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
          <MenuItem href={`/${locale}/apps/academy/my-courses`}>{dictionary['navigation'].myCourses}</MenuItem>
          <MenuItem href={`/${locale}/apps/academy/course-details`}>{dictionary['navigation'].courseDetails}</MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].logistics} icon={<i className='tabler-truck' />}>
          <MenuItem href={`/${locale}/apps/logistics/dashboard`}>{dictionary['navigation'].dashboard}</MenuItem>
          <MenuItem href={`/${locale}/apps/logistics/fleet`}>{dictionary['navigation'].fleet}</MenuItem>
        </SubMenu>

        <SubMenu label={dictionary['navigation'].invoice} icon={<i className='tabler-file-description' />}>
          <MenuItem href={`/${locale}/apps/invoice/list`}>{dictionary['navigation'].list}</MenuItem>
          <MenuItem href={`/${locale}/apps/invoice/preview/4987`} exactMatch={false} activeUrl='/apps/invoice/preview'>
            {dictionary['navigation'].preview}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/invoice/edit/4987`} exactMatch={false} activeUrl='/apps/invoice/edit'>
            {dictionary['navigation'].edit}
          </MenuItem>
          <MenuItem href={`/${locale}/apps/invoice/add`}>{dictionary['navigation'].add}</MenuItem>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].user} icon={<i className='tabler-user' />}>
          <MenuItem href={`/${locale}/apps/user/list`}>{dictionary['navigation'].list}</MenuItem>
          <MenuItem href={`/${locale}/apps/user/view`}>{dictionary['navigation'].view}</MenuItem>
        </SubMenu>
        <SubMenu label={'Roles and Admins'} icon={<i className='tabler-lock' />}>
          <MenuItem href={`/${locale}/apps/roles`}>{dictionary['navigation'].roles}</MenuItem>
          <MenuItem href={`/${locale}/apps/admins`}>{'Admins'}</MenuItem>
        </SubMenu>
        <MenuItem
          href={`/${locale}/apps/category`}
          icon={<i className='tabler-layout' />}
          exactMatch={false}
          activeUrl='/apps/category'
        >
          {'Category'}
        </MenuItem>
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
          <MenuItem href={`/${locale}/apps/employee/all-employees`}>All Employees</MenuItem>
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
        <MenuItem
          href={`/${locale}/apps/subcategory`}
          icon={<i className='tabler-layout' />}
          exactMatch={false}
          activeUrl='/apps/subcategory'
        >
          {'Sub Category'}
        </MenuItem>
        <MenuItem
          href={`/${locale}/apps/business`}
          icon={<i className='tabler-mail' />}
          exactMatch={false}
          activeUrl='/apps/business'
        >
          {'Business'}
        </MenuItem>
        <MenuItem href={`/${locale}/apps/chat`} icon={<i className='tabler-message-circle-2' />}>
          {dictionary['navigation'].chat}
        </MenuItem>
        <MenuItem href={`/${locale}/apps/calendar`} icon={<i className='tabler-calendar' />}>
          {dictionary['navigation'].calendar}
        </MenuItem>
        <MenuItem href={`/${locale}/apps/kanban`} icon={<i className='tabler-copy' />}>
          {dictionary['navigation'].kanban}
        </MenuItem>



        {/* //user route */}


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



        {/* keyword Route */}

        <SubMenu label={'Keywords'} icon={<i className='tabler-tags' />}>
          <MenuItem href={`/${locale}/apps/keywords/manage-keyword`}>{'Manage Keyword'}</MenuItem>
          <MenuItem href={`/${locale}/apps/keywords/import-keyword`}>{'Import Keyword'}</MenuItem>
          <MenuItem href={`/${locale}/apps/keywords/keyword-report`}>{'Report'}</MenuItem>
          <Menu href={`/${locale}/apps/keywords/import-singleKeyword`}></Menu>
        </SubMenu>



        {/* Dasbord */}


        <SubMenu label={'Happening'} icon={<i className='tabler-social' />}>
          <MenuItem icon={<i className='tabler-home' />}>
            Dashboard
          </MenuItem>
          <SubMenu label={'Posts'} icon={<i className='tabler-social' />}>
            <MenuItem href={`/${locale}/apps/posts/post-data`}>Posts</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/post-story`}>Story</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/polls-data`}>Polls</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/reaction`}>Manage Reactions</MenuItem>
          </SubMenu>
          <SubMenu label={'Report'} icon={<i className='tabler-label-important' />}>
            <MenuItem href={`/${locale}/apps/posts/report-data`}>Reported Post</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/report-story`}>Reported Story</MenuItem>
            <MenuItem>Reported Comment</MenuItem>
            <MenuItem>Reported Poll</MenuItem>
          </SubMenu>
          <SubMenu label={'Approval'} icon={<i className='tabler-location-check' />}>
            <MenuItem>Post Approval</MenuItem>
            <MenuItem>Story Approval</MenuItem>
            <MenuItem>Poll Approval</MenuItem>
          </SubMenu>

        </SubMenu>

        {/* Posts */}



        {/* Repost  ti-label-important */}



        {/* Approval  -location-check */}







        {/* <SubMenu label={dictionary['navigation'].pages} icon={<i className='tabler-file' />}>
            <MenuItem href={`/${locale}/pages/user-profile`}>{dictionary['navigation'].userProfile}</MenuItem>
            <MenuItem href={`/${locale}/pages/account-settings`}>{dictionary['navigation'].accountSettings}</MenuItem>
            <MenuItem href={`/${locale}/pages/faq`}>{dictionary['navigation'].faq}</MenuItem>
            <MenuItem href={`/${locale}/pages/pricing`}>{dictionary['navigation'].pricing}</MenuItem>
            <SubMenu label={dictionary['navigation'].miscellaneous}>
              <MenuItem href={`/${locale}/pages/misc/coming-soon`} target='_blank'>
                {dictionary['navigation'].comingSoon}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/under-maintenance`} target='_blank'>
                {dictionary['navigation'].underMaintenance}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/404-not-found`} target='_blank'>
                {dictionary['navigation'].pageNotFound404}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/misc/401-not-authorized`} target='_blank'>
                {dictionary['navigation'].notAuthorized401}
              </MenuItem>
            </SubMenu>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].authPages} icon={<i className='tabler-shield-lock' />}>
            <SubMenu label={dictionary['navigation'].login}>
              <MenuItem href={`/${locale}/pages/auth/login-v1`} target='_blank'>
                {dictionary['navigation'].loginV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/login-v2`} target='_blank'>
                {dictionary['navigation'].loginV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].register}>
              <MenuItem href={`/${locale}/pages/auth/register-v1`} target='_blank'>
                {dictionary['navigation'].registerV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-v2`} target='_blank'>
                {dictionary['navigation'].registerV2}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/register-multi-steps`} target='_blank'>
                {dictionary['navigation'].registerMultiSteps}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].verifyEmail}>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v1`} target='_blank'>
                {dictionary['navigation'].verifyEmailV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/verify-email-v2`} target='_blank'>
                {dictionary['navigation'].verifyEmailV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].forgotPassword}>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v1`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/forgot-password-v2`} target='_blank'>
                {dictionary['navigation'].forgotPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].resetPassword}>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v1`} target='_blank'>
                {dictionary['navigation'].resetPasswordV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/reset-password-v2`} target='_blank'>
                {dictionary['navigation'].resetPasswordV2}
              </MenuItem>
            </SubMenu>
            <SubMenu label={dictionary['navigation'].twoSteps}>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v1`} target='_blank'>
                {dictionary['navigation'].twoStepsV1}
              </MenuItem>
              <MenuItem href={`/${locale}/pages/auth/two-steps-v2`} target='_blank'>
                {dictionary['navigation'].twoStepsV2}
              </MenuItem>
            </SubMenu>
          </SubMenu> */}
        {/* <SubMenu label={dictionary['navigation'].wizardExamples} icon={<i className='tabler-dots' />}>
            <MenuItem href={`/${locale}/pages/wizard-examples/checkout`}>{dictionary['navigation'].checkout}</MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/property-listing`}>
              {dictionary['navigation'].propertyListing}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/wizard-examples/create-deal`}>
              {dictionary['navigation'].createDeal}
            </MenuItem>
          </SubMenu>
          <MenuItem href={`/${locale}/pages/dialog-examples`} icon={<i className='tabler-square' />}>
            {dictionary['navigation'].dialogExamples}
          </MenuItem> */}
        {/* <SubMenu label={dictionary['navigation'].widgetExamples} icon={<i className='tabler-chart-bar' />}>
            <MenuItem href={`/${locale}/pages/widget-examples/basic`}>{dictionary['navigation'].basic}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/advanced`}>{dictionary['navigation'].advanced}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/statistics`}>
              {dictionary['navigation'].statistics}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/charts`}>{dictionary['navigation'].charts}</MenuItem>
            <MenuItem href={`/${locale}/pages/widget-examples/actions`}>{dictionary['navigation'].actions}</MenuItem>
          </SubMenu> */}
        <SubMenu label={dictionary['navigation'].pages} icon={<i className='tabler-file' />}>
          <MenuItem href={`/${locale}/pages/user-profile`}>{dictionary['navigation'].userProfile}</MenuItem>
          <MenuItem href={`/${locale}/pages/account-settings`}>{dictionary['navigation'].accountSettings}</MenuItem>
          <MenuItem href={`/${locale}/pages/faq`}>{dictionary['navigation'].faq}</MenuItem>
          <MenuItem href={`/${locale}/pages/pricing`}>{dictionary['navigation'].pricing}</MenuItem>
          <SubMenu label={dictionary['navigation'].miscellaneous}>
            <MenuItem href={`/${locale}/pages/misc/coming-soon`} target='_blank'>
              {dictionary['navigation'].comingSoon}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/under-maintenance`} target='_blank'>
              {dictionary['navigation'].underMaintenance}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/404-not-found`} target='_blank'>
              {dictionary['navigation'].pageNotFound404}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/misc/401-not-authorized`} target='_blank'>
              {dictionary['navigation'].notAuthorized401}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].authPages} icon={<i className='tabler-shield-lock' />}>
          <SubMenu label={dictionary['navigation'].login}>
            <MenuItem href={`/${locale}/pages/auth/login-v1`} target='_blank'>
              {dictionary['navigation'].loginV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/login-v2`} target='_blank'>
              {dictionary['navigation'].loginV2}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].register}>
            <MenuItem href={`/${locale}/pages/auth/register-v1`} target='_blank'>
              {dictionary['navigation'].registerV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/register-v2`} target='_blank'>
              {dictionary['navigation'].registerV2}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/register-multi-steps`} target='_blank'>
              {dictionary['navigation'].registerMultiSteps}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].verifyEmail}>
            <MenuItem href={`/${locale}/pages/auth/verify-email-v1`} target='_blank'>
              {dictionary['navigation'].verifyEmailV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/verify-email-v2`} target='_blank'>
              {dictionary['navigation'].verifyEmailV2}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].forgotPassword}>
            <MenuItem href={`/${locale}/pages/auth/forgot-password-v1`} target='_blank'>
              {dictionary['navigation'].forgotPasswordV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/forgot-password-v2`} target='_blank'>
              {dictionary['navigation'].forgotPasswordV2}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].resetPassword}>
            <MenuItem href={`/${locale}/pages/auth/reset-password-v1`} target='_blank'>
              {dictionary['navigation'].resetPasswordV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/reset-password-v2`} target='_blank'>
              {dictionary['navigation'].resetPasswordV2}
            </MenuItem>
          </SubMenu>
          <SubMenu label={dictionary['navigation'].twoSteps}>
            <MenuItem href={`/${locale}/pages/auth/two-steps-v1`} target='_blank'>
              {dictionary['navigation'].twoStepsV1}
            </MenuItem>
            <MenuItem href={`/${locale}/pages/auth/two-steps-v2`} target='_blank'>
              {dictionary['navigation'].twoStepsV2}
            </MenuItem>
          </SubMenu>
        </SubMenu>
        <SubMenu label={dictionary['navigation'].wizardExamples} icon={<i className='tabler-dots' />}>
          <MenuItem href={`/${locale}/pages/wizard-examples/checkout`}>{dictionary['navigation'].checkout}</MenuItem>
          <MenuItem href={`/${locale}/pages/wizard-examples/property-listing`}>
            {dictionary['navigation'].propertyListing}
          </MenuItem>
          <MenuItem href={`/${locale}/pages/wizard-examples/create-deal`}>
            {dictionary['navigation'].createDeal}
          </MenuItem>
        </SubMenu>
        <MenuItem href={`/${locale}/pages/dialog-examples`} icon={<i className='tabler-square' />}>
          {dictionary['navigation'].dialogExamples}
        </MenuItem>
        <SubMenu label={dictionary['navigation'].widgetExamples} icon={<i className='tabler-chart-bar' />}>
          <MenuItem href={`/${locale}/pages/widget-examples/basic`}>{dictionary['navigation'].basic}</MenuItem>
          <MenuItem href={`/${locale}/pages/widget-examples/advanced`}>{dictionary['navigation'].advanced}</MenuItem>
          <MenuItem href={`/${locale}/pages/widget-examples/statistics`}>
            {dictionary['navigation'].statistics}
          </MenuItem>
          <MenuItem href={`/${locale}/pages/widget-examples/charts`}>{dictionary['navigation'].charts}</MenuItem>
          <MenuItem href={`/${locale}/pages/widget-examples/actions`}>{dictionary['navigation'].actions}</MenuItem>
        </SubMenu>
        {/* </MenuSection> */}
        <MenuSection label={dictionary['navigation'].formsAndTables}>
          <MenuItem href={`/${locale}/forms/form-layouts`} icon={<i className='tabler-layout' />}>
            {dictionary['navigation'].formLayouts}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-validation`} icon={<i className='tabler-checkup-list' />}>
            {dictionary['navigation'].formValidation}
          </MenuItem>
          <MenuItem href={`/${locale}/forms/form-wizard`} icon={<i className='tabler-git-merge' />}>
            {dictionary['navigation'].formWizard}
          </MenuItem>
          <MenuItem href={`/${locale}/react-table`} icon={<i className='tabler-table' />}>
            {dictionary['navigation'].reactTable}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-checkbox' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/form-elements`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].formELements}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-layout-board-split' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/mui-table`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].muiTables}
          </MenuItem>
        </MenuSection>
        <MenuSection label={dictionary['navigation'].chartsMisc}>
          <SubMenu label={dictionary['navigation'].charts} icon={<i className='tabler-chart-donut-2' />}>
            <MenuItem href={`/${locale}/charts/apex-charts`}>{dictionary['navigation'].apex}</MenuItem>
            <MenuItem href={`/${locale}/charts/recharts`}>{dictionary['navigation'].recharts}</MenuItem>
          </SubMenu>
          <MenuItem
            icon={<i className='tabler-cards' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/foundation`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].foundation}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-atom' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/user-interface/components`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].components}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-list-search' />}
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}/docs/menu-examples/overview`}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
          >
            {dictionary['navigation'].menuExamples}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-lifebuoy' />}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
            href='https://pixinvent.ticksy.com'
          >
            {dictionary['navigation'].raiseSupport}
          </MenuItem>
          <MenuItem
            icon={<i className='tabler-book-2' />}
            suffix={<i className='tabler-external-link text-xl' />}
            target='_blank'
            href={`${process.env.NEXT_PUBLIC_DOCS_URL}`}
          >
            {dictionary['navigation'].documentation}
          </MenuItem>
          <SubMenu label={dictionary['navigation'].others} icon={<i className='tabler-box' />}>
            <MenuItem suffix={<CustomChip label='New' size='small' color='info' round='true' />}>
              {dictionary['navigation'].itemWithBadge}
            </MenuItem>
            <MenuItem
              href='https://pixinvent.com'
              target='_blank'
              suffix={<i className='tabler-external-link text-xl' />}
            >
              {dictionary['navigation'].externalLink}
            </MenuItem>
            <SubMenu label={dictionary['navigation'].menuLevels}>
              <MenuItem>{dictionary['navigation'].menuLevel2}</MenuItem>
              <SubMenu label={dictionary['navigation'].menuLevel2}>
                <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
                <MenuItem>{dictionary['navigation'].menuLevel3}</MenuItem>
              </SubMenu>
            </SubMenu>
            <MenuItem disabled>{dictionary['navigation'].disabledMenu}</MenuItem>
          </SubMenu>
        </MenuSection>
      </Menu>
      {/* <Menu
          popoutMenuOffset={{ mainAxis: 23 }}
          menuItemStyles={menuItemStyles(verticalNavOptions, theme)}
          renderExpandIcon={({ open }) => <RenderExpandIcon open={open} transitionDuration={transitionDuration} />}
          renderExpandedMenuItemIcon={{ icon: <i className='tabler-circle text-xs' /> }}
          menuSectionStyles={menuSectionStyles(verticalNavOptions, theme)}
        >
          <GenerateVerticalMenu menuData={menuData(dictionary)} />
      </Menu>
          */}
      {/* </Menu> */}
    </ScrollWrapper >
  )
}

export default VerticalMenu
