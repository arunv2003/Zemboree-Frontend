// Next Imports
import { useParams, usePathname } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'
// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { TbAd, TbCalendar, TbMail, TbSpeakerphone, TbTicket } from 'react-icons/tb'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import { useAuth } from '@/contexts/AuthContext'
import EventIcon from '@mui/icons-material/Event';
import { BarChart2, BookOpenCheck, BrainCircuit, CalendarDays, CheckCircle, FileCheck, FileQuestion, ListTree, Mail, Puzzle, Trophy } from 'lucide-react'
import TrackChangesIcon from '@mui/icons-material/TrackChanges';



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
  const pathname = usePathname()


  const { hasPermission, user } = useAuth()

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

        {/* Start User side bar */}
        {(hasPermission('user_create_user:add') ||
          hasPermission('user_all_users:view') ||
          hasPermission('user_user_master:view')) && (
            <SubMenu label={'User'} icon={<i className='tabler-users' />}>
              {hasPermission('user_create_user:add') && (
                <MenuItem href={`/${locale}/apps/coustomers/createUser`}>{'Create User'}</MenuItem>
              )}
              {hasPermission('user_all_users:view') && (
                <MenuItem href={`/${locale}/apps/coustomers/alluser`}>{'All User'}</MenuItem>
              )}
              {hasPermission('user_user_master:view') && (
                <SubMenu label={'Masters'}>
                  <MenuItem href={`/${locale}/apps/coustomers/Master/userInterests`}>{'Interest'}</MenuItem>
                  <MenuItem href={`/${locale}/apps/coustomers/Master/userGender`}>{'Gender'}</MenuItem>
                  <MenuItem href={`/${locale}/apps/coustomers/Master/occupation`}>{'Occupation'}</MenuItem>
                  <MenuItem href={`/${locale}/apps/coustomers/Master/marritalStatus`}>{'Marrital Status'}</MenuItem>
                </SubMenu>
              )}
            </SubMenu>
          )}
        {/* End User side bar */}

        {/* Start Listing Sidebar */}
        {(hasPermission('listing_all_listing:view') ||
          hasPermission('listing_update_listing:view') ||
          hasPermission('listing_all_listing:add') ||
          hasPermission('listing_listing_approval:view') ||
          hasPermission('listing_master:view')) && (
            <SubMenu label='Listing' icon={<i className='tabler-shopping-cart' />}>
              {hasPermission('listing_all_listing:view') && (
                <MenuItem href={`/${locale}/apps/listing/all-listing`}>All Listing</MenuItem>
              )}
              {hasPermission('listing_update_listing:view') && (
                <MenuItem href={`/${locale}/apps/listing/update-listing`}>Update Listing</MenuItem>
              )}
              {hasPermission('listing_all_listing:add') && (
                <MenuItem href={`/${locale}/apps/listing/add-listing`}>Add Listing</MenuItem>
              )}
              {hasPermission('listing_master:view') && (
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
              )}
              {/* <MenuItem href={`/${locale}/apps/listing/listing-approval`}>Listing Approval</MenuItem> */}
            </SubMenu>
          )}
        {/* End Listing Sidebar */}

        {/* Start Product Sidebar */}
        {hasPermission('product_update_product:view') && (
          <SubMenu label={'Product & Group'} icon={<i className='tabler-box' />}>
            <MenuItem href={`/${locale}/apps/product/update-product`}>Add / Update Product</MenuItem>
            <MenuItem href={`/${locale}/apps/product/category`}>Category</MenuItem>

            <MenuItem href={`/${locale}/apps/product1/update-product`}>Product</MenuItem>
            <MenuItem href={`/${locale}/apps/product1/attribute-set`}>Attribute Set</MenuItem>
            <MenuItem href={`/${locale}/apps/product1/attribute`}>Attributes</MenuItem>
          </SubMenu>
        )}
        {/* End Product Sidebar */}

        {/* Start Manage Approval Sidebar */}
        {(hasPermission('approval_listing_approval:view') ||
          hasPermission('approval_image_approval:view') ||
          hasPermission('approval_product_approval:view') ||
          hasPermission('approval_review_approval:view')) && (
            <SubMenu label={'Manage Approval'} icon={<i className='tabler-box' />}>
              {hasPermission('approval_listing_approval:view') && (
                <MenuItem href={`/${locale}/apps/approval/listing-approval`}>Business Listing Approval</MenuItem>
              )}
              {hasPermission('approval_image_approval:view') && (
                <MenuItem href={`/${locale}/apps/approval/image-approval`}>Business Image Approval</MenuItem>
              )}
              {hasPermission('approval_review_approval:view') && <MenuItem href='#'>Business Review Approval</MenuItem>}
              {hasPermission('approval_product_approval:view') && (
                <MenuItem href={`/${locale}/apps/approval/product-approval`}>Business Product Approval</MenuItem>
              )}
            </SubMenu>
          )}
        {/* End Manage Approval Sidebar */}

        {/* Start Happening Sidebar */}
        {(hasPermission('happening_post:view') ||
          hasPermission('happening_story:view') ||
          hasPermission('happening_polls:view') ||
          hasPermission('happening_manage:view') ||
          hasPermission('happening_post_approve:view') ||
          hasPermission('happening_story_approve:view') ||
          hasPermission('happening_polls_approve:view') ||
          hasPermission('happening_post_report:view') ||
          hasPermission('happening_comment_report:view') ||
          hasPermission('happening_polls_report:view')) && (
            <SubMenu label={'Happening'} icon={<i className='tabler-social' />}>
              {/* <MenuItem icon={<i className='tabler-home' />}>
            Dashboard
          </MenuItem> */}
              {(hasPermission('happening_post:view') ||
                hasPermission('happening_story:view') ||
                hasPermission('happening_polls:view') ||
                hasPermission('happening_manage:view')) && (
                  <SubMenu label={'Posts'}>
                    {hasPermission('happening_post:view') && (
                      <MenuItem href={`/${locale}/apps/posts/post-data`}>Post</MenuItem>
                    )}
                    {hasPermission('happening_story:view') && (
                      <MenuItem href={`/${locale}/apps/posts/post-story`}>Story</MenuItem>
                    )}
                    {hasPermission('happening_polls:view') && (
                      <MenuItem href={`/${locale}/apps/posts/polls-data`}>Polls</MenuItem>
                    )}
                    {hasPermission('happening_manage:view') && (
                      <MenuItem href={`/${locale}/apps/posts/reaction`}>Manage Reactions</MenuItem>
                    )}
                  </SubMenu>
                )}

              {(hasPermission('happening_post_approve:view') ||
                hasPermission('happening_story_approve:view') ||
                hasPermission('happening_polls_approve:view')) && (
                  <SubMenu label={'Approval'}>
                    {hasPermission('happening_post_approve:view') && (
                      <MenuItem href={`/${locale}/apps/posts/approvel/postapprovel`}>Post Approval</MenuItem>
                    )}
                    {hasPermission('happening_story_approve:view') && (
                      <MenuItem href={`/${locale}/apps/posts/approvel/storyapprovel`}>Story Approval</MenuItem>
                    )}
                    {hasPermission('happening_polls_approve:view') && (
                      <MenuItem href={`/${locale}/apps/posts/approvel/pollsapprovel`}>Polls Approval</MenuItem>
                    )}
                  </SubMenu>
                )}

              {(hasPermission('happening_post_report:view') ||
                hasPermission('happening_comment_report:view') ||
                hasPermission('happening_polls_report:view')) && (
                  <SubMenu label={'Report'}>
                    {hasPermission('happening_post_report:view') && (
                      <MenuItem href={`/${locale}/apps/posts/reports/report-data`}>Reported Post</MenuItem>
                    )}
                    {hasPermission('happening_comment_report:view') && (
                      <MenuItem href={`/${locale}/apps/posts/reports/report-comment`}>Reported Comment</MenuItem>
                    )}
                    {hasPermission('happening_polls_report:view') && (
                      <MenuItem href={`/${locale}/apps/posts/reports/report-polls`}>Reported Polls</MenuItem>
                    )}
                  </SubMenu>
                )}
            </SubMenu>
          )}
        {/* End Happening Sidebar */}

        {/* start spiritual menu */}
        {(hasPermission('spiritual_hinduism_manage_temple:view') ||
          hasPermission('spiritual_hinduism_manage_content:view') ||
          hasPermission('spiritual_hinduism_festival:view') ||
          hasPermission('spiritual_hinduism_live_darshan:view') ||
          hasPermission('spiritual_hinduism_setting:view') ||
          hasPermission('spiritual_islam_prayer_times:view') ||
          hasPermission('spiritual_islam_reciter_list:view') ||
          hasPermission('spiritual_islam_quran_chapters:view') ||
          hasPermission('spiritual_islam_dua:view') ||
          hasPermission('spiritual_islam_dua_category:view') ||
          hasPermission('spiritual_islam_dikhras:view') ||
          hasPermission('spiritual_islam_allah_name:view') ||
          hasPermission('spiritual_islam_setting:view') ||
          hasPermission('spiritual_islam_mosque:view') ||
          hasPermission('spiritual_sikh_manage_gurudwara:view') ||
          hasPermission('spiritual_buddha_manage_temple:view') ||
          hasPermission('spiritual_buddha_manage_content:view') ||
          hasPermission('spiritual_buddha_festival:view') ||
          hasPermission('spiritual_buddha_live_darshan:view') ||
          hasPermission('spiritual_buddha_setting:view') ||
          hasPermission('spiritual_jain_manage_temple:view') ||
          hasPermission('spiritual_jain_manage_content:view') ||
          hasPermission('spiritual_jain_festival:view') ||
          hasPermission('spiritual_jain_live_darshan:view') ||
          hasPermission('spiritual_jain_setting:view') ||
          hasPermission('spiritual_christ_manage_church:view') ||
          hasPermission('spiritual_christ_manage_content:view') ||
          hasPermission('spiritual_christ_festival:view') ||
          hasPermission('spiritual_christ_live_darshan:view') ||
          hasPermission('spiritual_christ_setting:view')) && (
            <SubMenu label={'Spiritual'} icon={<i className='tabler-users' />}>
              {(hasPermission('spiritual_hinduism_manage_temple:view') ||
                hasPermission('spiritual_hinduism_manage_content:view') ||
                hasPermission('spiritual_hinduism_festival:view') ||
                hasPermission('spiritual_hinduism_live_darshan:view') ||
                hasPermission('spiritual_hinduism_setting:view')) && (
                  <SubMenu label={'Hinduism'}>
                    {hasPermission('spiritual_hinduism_manage_temple:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/hinduism/manage`}>{'Manage Temple'}</MenuItem>
                    )}
                    {hasPermission('spiritual_hinduism_manage_content:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/hinduism/content`}>{'Manage Content'}</MenuItem>
                    )}
                    {hasPermission('spiritual_hinduism_festival:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/hinduism/festival`}>{'Festivals'}</MenuItem>
                    )}
                    {hasPermission('spiritual_hinduism_live_darshan:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/hinduism/livedarshan`}>{'Live Darshan'}</MenuItem>
                    )}
                    {hasPermission('spiritual_hinduism_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/hinduism/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
              {(hasPermission('spiritual_islam_prayer_times:view') ||
                hasPermission('spiritual_islam_reciter_list:view') ||
                hasPermission('spiritual_islam_quran_chapters:view') ||
                hasPermission('spiritual_islam_dua:view') ||
                hasPermission('spiritual_islam_dua_category:view') ||
                hasPermission('spiritual_islam_dikhras:view') ||
                hasPermission('spiritual_islam_allah_name:view') ||
                hasPermission('spiritual_islam_setting:view') ||
                hasPermission('spiritual_islam_mosque:view')) && (
                  <SubMenu label={'Islam'}>
                    {hasPermission('spiritual_islam_prayer_times:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/prayer`}>{'Prayer Times'}</MenuItem>
                    )}
                    {hasPermission('spiritual_islam_reciter_list:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/reciter`}>{'Reciter List'}</MenuItem>
                    )}
                    {hasPermission('spiritual_islam_quran_chapters:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/quran-chapter`}>{'Quran Chapters'}</MenuItem>
                    )}
                    {(hasPermission('spiritual_islam_dua:view') || hasPermission('spiritual_islam_dua_category:view')) && (
                      <SubMenu label={'Dua'}>
                        {hasPermission('spiritual_islam_dua:view') && (
                          <MenuItem href={`/${locale}/apps/spritual/islam/dua`}>{'Dua'}</MenuItem>
                        )}
                        {hasPermission('spiritual_islam_dua_category:view') && (
                          <MenuItem href={`/${locale}/apps/spritual/islam/dua/category`}>{'Dua Category'}</MenuItem>
                        )}
                      </SubMenu>
                    )}
                    {hasPermission('spiritual_islam_dikhras:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/dikhras`}>{'Dikhra'}</MenuItem>
                    )}
                    {hasPermission('spiritual_islam_allah_name:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/allah-name`}>{'Allah Name'}</MenuItem>
                    )}
                    {hasPermission('spiritual_islam_mosque:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/mosque`}>{'Mosque'}</MenuItem>
                    )}
                    {hasPermission('spiritual_islam_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/islam/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
              {(hasPermission('spiritual_sikh_manage_gurudwara:view') ||
                hasPermission('spiritual_sikh_manage_content:view') ||
                hasPermission('spiritual_sikh_festival:view') ||
                hasPermission('spiritual_sikh_live_darshan:view') ||
                hasPermission('spiritual_sikh_setting:view')) && (
                  <SubMenu label={'Sikhism'}>
                    {hasPermission('spiritual_sikh_manage:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/sikh/manage`}>{'Manage Sikh'}</MenuItem>
                    )}
                    {hasPermission('spiritual_sikh_manage_content:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/sikh/content`}>{'Manage Content'}</MenuItem>
                    )}
                    {hasPermission('spiritual_sikh_festival:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/sikh/festival`}>{'Festivals'}</MenuItem>
                    )}
                    {hasPermission('spiritual_sikh_live_darshan:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/sikh/livedarshan`}>{'Live Darshan'}</MenuItem>
                    )}
                    {hasPermission('spiritual_sikh_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/sikh/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
              {(hasPermission('spiritual_jain_manage_temple:view') ||
                hasPermission('spiritual_jain_manage_content:view') ||
                hasPermission('spiritual_jain_festival:view') ||
                hasPermission('spiritual_jain_live_darshan:view') ||
                hasPermission('spiritual_jain_setting:view')) && (
                  <SubMenu label={'Jainism'}>
                    {hasPermission('spiritual_jain_manage_temple:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/jain/manage`}>{'Manage Jain'}</MenuItem>
                    )}
                    {hasPermission('spiritual_jain_manage_content:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/jain/content`}>{'Manage Content'}</MenuItem>
                    )}
                    {hasPermission('spiritual_jain_festival:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/jain/festival`}>{'Festivals'}</MenuItem>
                    )}
                    {hasPermission('spiritual_jain_live_darshan:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/jain/livedarshan`}>{'Live Darshan'}</MenuItem>
                    )}
                    {hasPermission('spiritual_jain_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/jain/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
              {(hasPermission('spiritual_buddha_manage_temple:view') ||
                hasPermission('spiritual_buddha_manage_content:view') ||
                hasPermission('spiritual_buddha_festival:view') ||
                hasPermission('spiritual_buddha_live_darshan:view') ||
                hasPermission('spiritual_buddha_setting:view')) && (
                  <SubMenu label={'Buddhism'}>
                    {hasPermission('spiritual_buddha_manage_temple:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/buddha/manage`}>{'Manage Temple'}</MenuItem>
                    )}
                    {hasPermission('spiritual_buddha_manage_content:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/buddha/content`}>{'Manage Content'}</MenuItem>
                    )}
                    {hasPermission('spiritual_buddha_festival:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/buddha/festival`}>{'Festivals'}</MenuItem>
                    )}
                    {hasPermission('spiritual_buddha_live_darshan:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/buddha/livedarshan`}>{'Live Darshan'}</MenuItem>
                    )}
                    {hasPermission('spiritual_buddha_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/buddha/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
              {(hasPermission('spiritual_christ_manage_church:view') ||
                hasPermission('spiritual_christ_manage_content:view') ||
                hasPermission('spiritual_christ_festival:view') ||
                hasPermission('spiritual_christ_live_darshan:view') ||
                hasPermission('spiritual_christ_setting:view')) && (
                  <SubMenu label={'Christianity'}>
                    {hasPermission('spiritual_christ_manage_church:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/christ/manage`}>{'Manage Church'}</MenuItem>
                    )}
                    {hasPermission('spiritual_christ_manage_content:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/christ/content`}>{'Manage Content'}</MenuItem>
                    )}
                    {hasPermission('spiritual_christ_festival:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/christ/festival`}>{'Festivals'}</MenuItem>
                    )}
                    {hasPermission('spiritual_christ_live_darshan:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/christ/livedarshan`}>{'Live Darshan'}</MenuItem>
                    )}
                    {hasPermission('spiritual_christ_setting:view') && (
                      <MenuItem href={`/${locale}/apps/spritual/christ/setting`}>{'Setting'}</MenuItem>
                    )}
                  </SubMenu>
                )}
            </SubMenu>
          )}
        {/* end spritual menu */}

        {/* Start manage Events Side bar*/}
        {(hasPermission('event_masters:view') ||
          hasPermission('event_dashboard:view') ||
          hasPermission('event_event_booking:view') ||
          hasPermission('event_manageEvents:view')) && (
            <SubMenu label='Event' icon={<EventIcon size={20} />}>
              {/* {hasPermission("event_dashboard:view") && <MenuItem href={`/${locale}/apps/event/dashboard`}>Dashboard</MenuItem>} */}

              {hasPermission('event_masters:view') && (
                <SubMenu label='Masters' icon={<ListTree size={20} />}>
                  {hasPermission('event_masters:view') && (
                    <MenuItem href={`/${locale}/apps/event/masters/category`}>Categories</MenuItem>
                  )}
                  {hasPermission('event_masters:view') && (
                    <MenuItem href={`/${locale}/apps/event/masters/artist`}>Artist</MenuItem>
                  )}
                  {hasPermission('event_masters:view') && (
                    <MenuItem href={`/${locale}/apps/event/masters/language`}>Language</MenuItem>
                  )}
                  {hasPermission('event_masters:view') && (
                    <MenuItem href={`/${locale}/apps/event/masters/coupon`}>Coupon</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('event_manageEvents:view') && (
                <SubMenu label='Manage Event' icon={<CalendarDays size={20} />}>
                  {hasPermission('event_manageEvents:add') && (
                    <MenuItem href={`/${locale}/apps/event/manageEvents/add`}>Add Event</MenuItem>
                  )}
                  {hasPermission('event_manageEvents:view') && (
                    <MenuItem href={`/${locale}/apps/event/manageEvents`}>Manage Events</MenuItem>
                  )}
                  {hasPermission('event_manageEvents:view') && (
                    <MenuItem href={`/${locale}/apps/event/commission`}>Commission</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('event_withdraw_requests:view') && (
                <MenuItem href={`/${locale}/apps/event/withdraw_requests`}>Withdraw Requests</MenuItem>
              )}
              {hasPermission('event_banner:view') && (
                <MenuItem href={`/${locale}/apps/event/banner`}>Home Banner</MenuItem>
              )}


              {hasPermission('event_event_approval:view') && (
                <SubMenu label='Event Approval' icon={<FileCheck size={20} />}>
                  {hasPermission('event_event_approval:view') && (
                    <MenuItem href={`/${locale}/apps/event/approval`}>Approval</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('event_event_report:view') && (
                <MenuItem href={`/${locale}/apps/event/eventReport`}>Console Event Report</MenuItem>
              )}
            </SubMenu>
          )}
        {/* End manage Events Side bar*/}

        {/* Start Utsav  sidebar here */}
        {(hasPermission('utsav_master:view') ||
          hasPermission('utsav_manage_utsav:view') ||
          hasPermission('utsav_vendor_wise_utsav:view') ||
          hasPermission('utsav_approval:view') ||
          hasPermission('utsav_banner:view') ||
          hasPermission('utsav_promotional_banner:view')) && (
            <SubMenu label='Utsav' icon={<TbTicket size={20} />}>
              {hasPermission('utsav_master:view') && <MenuItem href={`/${locale}/apps/utsav/master`}>Master</MenuItem>}
              {hasPermission('utsav_manage_utsav:view') && (
                <MenuItem href={`/${locale}/apps/utsav/managecoupon`}>Manage Utsav</MenuItem>
              )}
              {hasPermission('utsav_vendor_wise_utsav:view') && (
                <MenuItem href={`/${locale}/apps/utsav/vendorwisecoupon`}>Vendor Wise Utsav</MenuItem>
              )}
              {hasPermission('utsav_approval:view') && (
                <MenuItem href={`/${locale}/apps/utsav/approval`}>Approval</MenuItem>
              )}

              {/* promotional banner */}
              {(hasPermission('utsav_banner:view') || hasPermission('utsav_promotional_banner:view')) && (
                <SubMenu label='Banners' icon={<TbAd size={20} />}>
                  {hasPermission('utsav_banner:view') && (
                    <MenuItem href={`/${locale}/apps/utsav/banner`}>Home Banner</MenuItem>
                  )}
                  {hasPermission('utsav_promotional_banner:view') && (
                    <MenuItem href={`/${locale}/apps/utsav/banner/promotional`}>Promotional Banner</MenuItem>
                  )}
                </SubMenu>
              )}
            </SubMenu>
          )}
        {/* End Utsav sidebar here */}

        {/* Start Quiz Sidebar Here */}
        {(hasPermission('quiz_quiz_zone:view') ||
          hasPermission('quiz_dailyquiz:view') ||
          hasPermission('quiz_contest:view') ||
          hasPermission('quiz_funAndLearn:view') ||
          hasPermission('quiz_guesstheword:view') ||
          hasPermission('quiz_trueAndFalse:view') ||
          hasPermission('quiz_leaderboard:view') ||
          hasPermission('quiz_coin_plan:view') ||
          hasPermission('quiz_notification:view') ||
          hasPermission('quiz_user_details:view') ||
          hasPermission('quiz_in_app_purchase:view') ||
          hasPermission('quiz_activity_tracker:view')) && (
            <SubMenu label='Quiz' icon={<FileQuestion size={20} />}>
              {hasPermission('quiz_quiz_type:view') && (
                <MenuItem href={`/${locale}/apps/quiz/quiztype`}>Quiz Type</MenuItem>
              )}
              <SubMenu label='Quiz Zone' icon={<BookOpenCheck size={20} />}>
                {hasPermission('quiz_quiz_zone:view') && (
                  <MenuItem href={`/${locale}/apps/quiz/quizzone`}>Category</MenuItem>
                )}
                {hasPermission('quiz_quiz_zone:view') && (
                  <MenuItem href={`/${locale}/apps/quiz/quizzone/subCategory`}>Sub Category</MenuItem>
                )}
                {hasPermission('quiz_quiz_zone:view') && (
                  <MenuItem href={`/${locale}/apps/quiz/quizzone/managelevel`}>Manage Level</MenuItem>
                )}
                {hasPermission('quiz_quiz_zone:view') && (
                  <MenuItem href={`/${locale}/apps/quiz/quizzone/question/report`}>Question Report</MenuItem>
                )}
              </SubMenu>
              {hasPermission('quiz_dailyquiz:view') && (
                <MenuItem href={`/${locale}/apps/quiz/dailyquiz`}>Daily Quiz</MenuItem>
              )}

              {hasPermission('quiz_contest:view') && (
                <SubMenu label='Contest' icon={<Trophy size={20} />}>
                  {hasPermission('quiz_contest:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/contest`}>Manage Contest</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('quiz_funAndLearn:view') && (
                <SubMenu label='Fun And Learn' icon={<BrainCircuit size={20} />}>
                  {hasPermission('quiz_funAndLearn:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/funAndLearn`}>Category</MenuItem>
                  )}
                  {hasPermission('quiz_funAndLearn:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/funAndLearn/SubCategory`}>Sub Category</MenuItem>
                  )}
                  {hasPermission('quiz_funAndLearn:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/funAndLearn/managelevel`}>Manage Level</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('quiz_guesstheword:view') && (
                <SubMenu label='Guess The Word' icon={<Puzzle size={20} />}>
                  {hasPermission('quiz_guesstheword:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/guesetheword`}>Category</MenuItem>
                  )}
                  {hasPermission('quiz_guesstheword:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/guesetheword/subCategory`}>Sub Category</MenuItem>
                  )}
                  {hasPermission('quiz_guesstheword:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/guesetheword/managelevel`}>Manage Level</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('quiz_trueAndFalse:view') && (
                <SubMenu label='True And False' icon={<CheckCircle size={20} />}>
                  {hasPermission('quiz_trueAndFalse:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/trueAndFalse`}>Category</MenuItem>
                  )}
                  {hasPermission('quiz_trueAndFalse:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/trueAndFalse/subCategory`}>Sub Category</MenuItem>
                  )}
                  {hasPermission('quiz_trueAndFalse:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/trueAndFalse/managelevel`}>Manage Level</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('quiz_leaderboard:view') && (
                <SubMenu label='Leaderboard' icon={<BarChart2 size={20} />}>
                  {hasPermission('quiz_leaderboard:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/leaderboard`}>Leaderboard All</MenuItem>
                  )}
                  {hasPermission('quiz_leaderboard:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/leaderboard/daily`}>Leaderboard Daily</MenuItem>
                  )}
                  {hasPermission('quiz_leaderboard:view') && (
                    <MenuItem href={`/${locale}/apps/quiz/leaderboard/monthly`}>Leaderboard Monthly</MenuItem>
                  )}
                </SubMenu>
              )}

              {hasPermission('quiz_coin_plan:view') && (
                <MenuItem href={`/${locale}/apps/quiz/coinplan`}>Coin Plan</MenuItem>
              )}
              {hasPermission('quiz_notification:view') && (
                <MenuItem href={`/${locale}/apps/quiz/notification`}>Send Notification</MenuItem>
              )}
              {hasPermission('quiz_user_details:view') && (
                <MenuItem href={`/${locale}/apps/quiz/userdetails`}>User Details</MenuItem>
              )}
              {hasPermission('quiz_in_app_purchase:view') && (
                <MenuItem href={`/${locale}/apps/quiz/inappurchase`}>Coin Order</MenuItem>
              )}
              {hasPermission('quiz_activity_tracker:view') && (
                <MenuItem href={`/${locale}/apps/quiz/activitytracker`}>Activity Tracker</MenuItem>
              )}
            </SubMenu>
          )}
        {/* End Quiz Sidebar Here */}


        

        {/* Start Premium Listing sidebar here */}
        {(hasPermission('premium_listing_paid_master:view') ||
          hasPermission('premium_listing_paid_listing:view') ||
          hasPermission('premium_listing_fixed_listings:view') ||
          hasPermission('premium_listing_fixed_master:view') ||
          hasPermission('premium_listing_banner_listings:view') ||
          hasPermission('premium_listing_banner_master:view') ||
          hasPermission('premium_listing_approvel_banner:view') ||
          hasPermission('premium_listing_approvel_fixed:view,') ||
          hasPermission('premium_listing_approvel_paid:view')) && (
            <SubMenu label='Premium Listing' icon={<i className='tabler-currency-rupee' size={20} />}>
              {(hasPermission('premium_listing_paid_master:view') ||
                hasPermission('premium_listing_paid_listing:view')) && (
                  <SubMenu label='Paid Listing'>
                    {hasPermission('premium_listing_paid_master:view') && (
                      <SubMenu label={'Master'}>
                        <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/add-package`}>Paid Package</MenuItem>
                      </SubMenu>
                    )}
                    {hasPermission('premium_listing_paid_listing:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/add-paid-listing`}>
                        All Paid Listings
                      </MenuItem>
                    )}
                  </SubMenu>
                )}

              {(hasPermission('premium_listing_fixed_listings:view') ||
                hasPermission('premium_listing_fixed_master:view')) && (
                  <SubMenu label='Fixed Listing'>
                    {hasPermission('premium_listing_fixed_master:view') && (
                      <SubMenu label={'Master'}>
                        <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/add-package`}>
                          Fixed Package
                        </MenuItem>
                      </SubMenu>
                    )}
                    {hasPermission('premium_listing_fixed_listings:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/add-fixed-listing`}>
                        All Fixed Listings
                      </MenuItem>
                    )}
                  </SubMenu>
                )}

              {(hasPermission('premium_listing_banner_listings:view') ||
                hasPermission('premium_listing_banner_master:view')) && (
                  <SubMenu label='Banner Listing'>
                    {hasPermission('premium_listing_banner_master:view') && (
                      <SubMenu label={'Master'}>
                        <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/add-package`}>
                          Banner Package
                        </MenuItem>
                      </SubMenu>
                    )}
                    {hasPermission('premium_listing_banner_listings:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/add-banner`}>
                        All Banners Listings
                      </MenuItem>
                    )}
                  </SubMenu>
                )}


              {
                <SubMenu label={'Invoice'}>
                  <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/paid-listing-approvel`}>
                    Paid Listing Invoice{' '}
                  </MenuItem>
                  <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/approvel-fixed-listing`}>
                    Fiexd Listing Invoice
                  </MenuItem>
                  <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/banner-invoice`}>
                    Banner Listing Invoice
                  </MenuItem>
                </SubMenu>
              }


              {(hasPermission('premium_listing_approvel_banner') ||
                hasPermission('premium_listing_approvel_fixed,') ||
                hasPermission('premium_listing_approvel_paid:view')) && (
                  <SubMenu label={'Approval'}>
                    {hasPermission('premium_listing_approvel_paid:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/paid-listing-approvel`}>
                        Paid Listing{' '}
                      </MenuItem>
                    )}

                    {hasPermission('premium_listing_approvel_fixed:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/approvel-fixed-listing`}>
                        Fiexd Listing
                      </MenuItem>
                    )}
                    {hasPermission('premium_listing_approvel_banner:view') && (
                      <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/banner-approvel`}>
                        Banner Listing
                      </MenuItem>
                    )}
                  </SubMenu>
                )}
            </SubMenu>
          )}
        {/* End Premium Listing sidebar here */}

        {/* START BUSINESS ENQUIRY SIDEBAR */}
        {(hasPermission('enquiry_all_enquiry:view') ||
          hasPermission('enquiry_enq_distribution:view') ||
          hasPermission('enquiry_conf_distribution:view')) && (
            <SubMenu label={'Business Enquiry'} icon={<i className='tabler-businessplan' />}>
              {hasPermission('enquiry_all_enquiry:view') && (
                <MenuItem href={`/${locale}/apps/enquiry`}>All Enquiries</MenuItem>
              )}
              {hasPermission('enquiry_enq_distribution:view') && <MenuItem href={`#`}>Enquiry Distribution</MenuItem>}
              {hasPermission('enquiry_conf_distribution:view') && <MenuItem href={`#`}>Distribution Config</MenuItem>}
            </SubMenu>
          )}
        {/* END BUSINESS ENQUIRY SIDEBAR */}

        {/* follow up start */}
        {(hasPermission('follow_up_master:view') ||
          hasPermission('follow_up_team:view') ||
          hasPermission('follow_up_meeting:view') ||
          hasPermission('follow_up_call:view') ||
          hasPermission('follow_up_call:global_view')) && (
            <SubMenu label={'Follow Up'} icon={<i className='tabler-user-check' />}>
              {hasPermission('follow_up_master:view') && (
                <MenuItem href={`/${locale}/apps/followup/master`}>Master</MenuItem>
              )}
              {(hasPermission('follow_up_team:view') || hasPermission('follow_up_team:global_view')) && (
                <MenuItem href={`/${locale}/apps/followup/teams`}>All Teams</MenuItem>
              )}
              {(hasPermission('follow_up_meeting:global_view') || hasPermission('follow_up_meeting:view')) && (
                <MenuItem
                  activeUrl={[
                    `/${locale}/apps/followup/all-meetings/${user?.userId?._id}`,
                    `/${locale}/apps/followup/all-meetings`,
                    `/${locale}/apps/followup/create`
                  ]}
                  href={`/${locale}/apps/followup/all-meetings${user?.userType === 'Employee' ? '/' + user?.userId?._id : '/'}`}
                >
                  All Meetings
                </MenuItem>
              )}
              {(hasPermission('follow_up_meeting:view') || hasPermission('follow_up_meeting:global_view')) && (
                <MenuItem
                  activeUrl={[
                    `/${locale}/apps/followup/scheduled/${user?.userId?._id}`,
                    `/${locale}/apps/followup/scheduled`
                  ]}
                  href={`/${locale}/apps/followup/scheduled${user?.userType === 'Employee' ? '/' + user?.userId?._id : '/'}`}
                >
                  Scheduled Meetings
                </MenuItem>
              )}
              {(hasPermission('follow_up_call:global_view') || hasPermission('follow_up_call:view')) && (
                <MenuItem
                  activeUrl={[
                    `/${locale}/apps/followup/all-calls`,
                    `/${locale}/apps/followup/create-call`,
                    `${pathname.includes('/apps/followup/scheduled/edit/') ? pathname : null}`
                  ]}
                  href={`/${locale}/apps/followup/all-calls${user?.userType === 'Employee' ? '/' + user?.userId?._id : '/'}`}
                >
                  All Calls
                </MenuItem>
              )}
              {(hasPermission('follow_up_call:global_view') || hasPermission('follow_up_call:view')) && (
                <MenuItem
                  activeUrl={[
                    `/${locale}/apps/followup/scheduled-calls`,
                    `${pathname.includes('/apps/followup/scheduled-calls/edit/') ? pathname : null}`,
                    `/${locale}/apps/followup/scheduled-calls/${user?.userId?._id}`
                  ]}
                  href={`/${locale}/apps/followup/scheduled-calls${user?.userType === 'Employee' ? '/' + user?.userId?._id : '/'}`}
                >
                  Scheduled Calls
                </MenuItem>
              )}
            </SubMenu>
          )}
        {/* follow up end */}

        {/* Employee Sidebar start */}
        {(hasPermission('employees_master:view') || hasPermission('employees_all_employees:view')) && (
          <SubMenu label={'Employee'} icon={<i className='tabler-user-check' />}>
            {hasPermission('employees_master:view') && (
              <MenuItem href={`/${locale}/apps/employee/master`}>Master</MenuItem>
            )}
            {hasPermission('employees_all_employees:view') && (
              <MenuItem href={`/${locale}/apps/employee/all-employees`}>All Employees</MenuItem>
            )}
          </SubMenu>
        )}
        {/* Employee Side bar End */}


        {/* Utsav Package Start */}
        {(hasPermission('utsav_package_voucher_type_list:view') ||
          hasPermission('utsav_package_utsav_packages_list:view') ||
          hasPermission('utsav_package_discount_List:view') ||
          hasPermission('utsav_package_All_orders:view') ||
          hasPermission('utsav_package_members_list:view')) && (
            <SubMenu label='Utsav Package' icon={<i className='tabler-package' />}>
              {hasPermission('utsav_package_voucher_type_list:view') && (
                <SubMenu label='Master'>
                  <MenuItem href={`/${locale}/apps/utsav-package/voucher-list`}>Voucher Type List</MenuItem>
                </SubMenu>
              )}

              {hasPermission('utsav_package_utsav_packages_list:view') && (
                <MenuItem activeUrl={[`/${locale}/apps/utsav-package/utsav-packages`, `/${locale}/apps/utsav-package/add-new`]} href={`/${locale}/apps/utsav-package/utsav-packages`}>Utsav Package List</MenuItem>
              )}

              {hasPermission('utsav_package_discount_List:view') && (
                <MenuItem activeUrl={[`/${locale}/apps/utsav-package/discount-code`, `/${locale}/apps/utsav-package/create-discount`]} href={`/${locale}/apps/utsav-package/discount-code `}>Discount List</MenuItem>
              )}

              {hasPermission('utsav_package_All_orders:view') && (
                <MenuItem activeUrl={[`/${locale}/apps/utsav-package/all-order`, `/${locale}/apps/utsav-package/create-order`]} href={`/${locale}/apps/utsav-package/all-order`}>All Orders</MenuItem>
              )}

              {hasPermission('utsav_package_members_list:view') && (
                <MenuItem href={`/${locale}/apps/utsav-package/members-list`}>Members List</MenuItem>
              )}
            </SubMenu>
          )}
        {/* Utsav Package End */}

        {/* Customer Care Tickets Start Here */}
        {(hasPermission('customer_care_ticket_predefined_reply:view') || hasPermission('customer_care_ticket_all_tickets:view')) && (
          <SubMenu label='Customer Care' icon={<i className='tabler-headset' />}>
            {hasPermission('customer_care_ticket_predefined_reply:view') && (
              <MenuItem
                activeUrl={[
                  `/${locale}/apps/custmore-tickets/predifiend-reply`,
                  `/${locale}/apps/custmore-tickets/pre-definend`
                ]}
                href={`/${locale}/apps/custmore-tickets/predifiend-reply`}
              >
                {'Predefined Reply'}
              </MenuItem>
            )}
            {/* apps/custmore-tickets/tickets-card */}
            {hasPermission('customer_care_ticket_all_tickets:view') && (
              <MenuItem
                activeUrl={[
                  `/${locale}/apps/custmore-tickets/tickets-card`,
                  `/${locale}/apps/custmore-tickets/new-ticket`
                ]}
                href={`/${locale}/apps/custmore-tickets/tickets-card`}
              >
                {'All Ticket'}
              </MenuItem>
            )}
          </SubMenu>
        )}
        {/* Custmore Care Tickets End Here */}

            {/* Start Blog Side bar Page */}
        {(hasPermission('blog_master:view') ||
          hasPermission('blog_all_blogs:view') ||
          hasPermission('blog_approve:view')) && (
            <SubMenu label='Blog' icon={<i className='tabler-notes' />}>
              {hasPermission('blog_master:view') && (
                <SubMenu label='Master'>
                  <MenuItem icon={<i className='custom-blog-icon' />} href={`/${locale}/apps/blogs/category`}>
                    {'Category'}
                  </MenuItem>
                  <MenuItem icon={<i className='custom-blog-icon' />} href={`/${locale}/apps/blogs/masters`}>
                    {'Tag'}
                  </MenuItem>
                </SubMenu>
              )}
              {hasPermission('blog_all_blogs:view') && (
                <MenuItem
                  activeUrl={[`/${locale}/apps/blogs/blog-list`, `/${locale}/apps/blogs/add-blog`]}
                  href={`/${locale}/apps/blogs/blog-list`}
                >
                  {'Blog List'}
                </MenuItem>
              )}
              {hasPermission('blog_approve:view') && (
                <MenuItem href={`/${locale}/apps/blogs/approve-blogs`}>{'Blog Approval '}</MenuItem>
              )}
            </SubMenu>
          )}
        {/* End Blog side bar Page */}

        {/*Live Meeting Start here */}
        {hasPermission('live_meeting_all_meetings:view') && <SubMenu label="Live Meetings" icon={<i className='tabler tabler-video' />}
        >
          <MenuItem href={`/${locale}/apps/live-meeting`}>Live Metting</MenuItem>
        </SubMenu>}
        {/* performance_goal */}
        {/*Live Meeting end here  */}

        {/* Goal Manage Start Here  */}
       {hasPermission('performance_goal:view') && <SubMenu label="Goal Manage" icon={<TrackChangesIcon/>}>
          <MenuItem  activeUrl={[`/${locale}/apps/goal/manage-goal`,`/${locale}/apps/goal/add-goal`]}
           href={`/${locale}/apps/goal/manage-goal`}>Goal Manage List</MenuItem>
        </SubMenu>}

        {/* Goal Manage End Here  */}

        {/* Calendar side bar start here */}
        {hasPermission('event_calendar_calendar:view') && (
          <MenuItem href={`/${locale}/apps/calendar`} icon={<TbCalendar size={20} />}>
            Calendar
          </MenuItem>
        )}
        {/* Calendar side bar end here */}


        {/* bug menu side bar start */}
        {(hasPermission('bug_all_bugs:view') || hasPermission('bug_category:view')) && (
          <SubMenu label={'Bug'} icon={<i className='tabler-bug' />}>
            {hasPermission('bug_all_bugs:view') && <MenuItem href={`/${locale}/apps/bug/list`}>Bug List</MenuItem>}
            {hasPermission('bug_category:view') && (
              <MenuItem href={`/${locale}/apps/bug/category`}>Bug Category</MenuItem>
            )}
          </SubMenu>
        )}
        {/* bug menu side bar end */}

        {/* TODO menu side bar start */}
        {hasPermission('todos_all_todo:view') && (
          <MenuItem
            href={`/${locale}/apps/todo`}
            icon={<i className='tabler-checklist' />}
            exactMatch={false}
            activeUrl='/apps/todo'
          >
            {'Todo'}
          </MenuItem>
        )}
        {/* TODO menu side bar end */}

        {/* announcement side bar start here */}
        {hasPermission('announce:view') && (
          <MenuItem href={`/${locale}/apps/announce`} icon={<TbSpeakerphone size={20} />}>
            Announcement
          </MenuItem>
        )}
        {/* announcement side bar end here */}

        {/* Start keyword side bar */}
        {(hasPermission('keywords_manage:view') ||
          hasPermission('keywords_import:view') ||
          hasPermission('keywords_report:view')) && (
            <SubMenu label={'Keywords'} icon={<i className='tabler-tags' />}>
              {hasPermission('keywords_manage:view') && (
                <MenuItem href={`/${locale}/apps/keywords/manage-keyword`}>{'Manage Keyword'}</MenuItem>
              )}
              {hasPermission('keywords_import:view') && (
                <MenuItem href={`/${locale}/apps/keywords/import-keyword`}>{'Import Keyword'}</MenuItem>
              )}
              {hasPermission('keywords_report:view') && (
                <MenuItem href={`/${locale}/apps/keywords/keyword-report`}>{'Report'}</MenuItem>
              )}
              <Menu href={`/${locale}/apps/keywords/import-singleKeyword`}></Menu>
            </SubMenu>
          )}
        {/* End keyword side bar */}

        {/* Start Blog Side bar Page */}
        {(hasPermission('blog_master:view') ||
          hasPermission('blog_all_blogs:view') ||
          hasPermission('blog_approve:view')) && (
            <SubMenu label='Blog' icon={<i className='tabler-notes' />}>
              {hasPermission('blog_master:view') && (
                <SubMenu label='Master'>
                  <MenuItem icon={<i className='custom-blog-icon' />} href={`/${locale}/apps/blogs/category`}>
                    {'Category'}
                  </MenuItem>
                  <MenuItem icon={<i className='custom-blog-icon' />} href={`/${locale}/apps/blogs/masters`}>
                    {'Tag'}
                  </MenuItem>
                </SubMenu>
              )}
              {hasPermission('blog_all_blogs:view') && (
                <MenuItem
                  activeUrl={[`/${locale}/apps/blogs/blog-list`, `/${locale}/apps/blogs/add-blog`]}
                  href={`/${locale}/apps/blogs/blog-list`}
                >
                  {'Blog List'}
                </MenuItem>
              )}
              {hasPermission('blog_approve:view') && (
                <MenuItem href={`/${locale}/apps/blogs/approve-blogs`}>{'Blog Approval '}</MenuItem>
              )}
            </SubMenu>
          )}
        {/* End Blog side bar Page */}

        {/*Live Meeting Start here */}
        {hasPermission('live_meeting_all_meetings:view') && <SubMenu label="Live Meetings" icon={<i className='tabler tabler-video' />}
        >
          <MenuItem href={`/${locale}/apps/live-meeting`}>Live Metting</MenuItem>
        </SubMenu>}

        {/*Live Meeting end here  */}

        {/* Calendar side bar start here */}
        {hasPermission('event_calendar_calendar:view') && (
          <MenuItem href={`/${locale}/apps/calendar`} icon={<TbCalendar size={20} />}>
            Calendar
          </MenuItem>
        )}
        {/* Calendar side bar end here */}




        {/* Newsletter Subscription side bar */}
        {hasPermission('newsletter:view') && (
          <MenuItem href={`/${locale}/apps/news`} icon={<TbMail size={20} />}>
            Newsletter
          </MenuItem>
        )}

        {/* mail */}
        {hasPermission("mail:view") && (
          <MenuItem href={`/${locale}/apps/mail`} icon={<TbMail size={20} />}>
            Email
          </MenuItem>
        )}


        {/* End Newsletter Subscription side bar */}

        {/* Role and Permission side bar */}
        {hasPermission('role:view') && (
          <MenuItem
            href={`/${locale}/apps/role`}
            icon={<i className='tabler-checklist' />}
            exactMatch={false}
            activeUrl='/apps/role'
          >
            {'Role and Permission'}
          </MenuItem>
        )}
        {/* End Role and Permission side bar */}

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
          <SubMenu label={'Report'} icon={<i className='tabler-label-important' />}>
            <MenuItem href={`/${locale}/apps/posts/report-data`}>Reported Post</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/report-story`}>Reported Story</MenuItem>
            <MenuItem>Reported Comment</MenuItem>
            <MenuItem>Reported Poll</MenuItem>
          </SubMenu>
          <SubMenu label={'Approval'} icon={<i className='tabler-location-check' />}>

            <MenuItem href={`/${locale}/apps/posts/approvel/postapprovel`}>Post Approval</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/approvel/storyapprovel`}>Story Approval</MenuItem>
            <MenuItem href={`/${locale}/apps/posts/approvel/pollsapprovel`} >Poll Approval</MenuItem>

          </SubMenu>

        </SubMenu> */}
        {/* Posts */}

        {/* Repost  ti-label-important */}
        {/* Approval  -location-check */}
        {/* Dasbord */}

        {/* {(
          hasPermission("happening_post:view") ||
          hasPermission("happening_story:view") ||
          hasPermission("happening_polls:view") ||
          hasPermission("happening_manage:view") ||
          hasPermission("happening_post_approve:view") ||
          hasPermission("happening_story_approve:view") ||
          hasPermission("happening_polls_approve:view") ||
          hasPermission("happening_post_report:view") ||
          hasPermission("happening_comment_report:view") ||
          hasPermission("happening_polls_report:view")
        ) && <SubMenu label={'Happening'} icon={<i className='tabler-social' />}>

            {(hasPermission("happening_post:view") || hasPermission("happening_story:view") || hasPermission("happening_polls:view") || hasPermission("happening_manage:view")) && <SubMenu label={'Posts'}>
              {hasPermission("happening_post:view") && <MenuItem href={`/${locale}/apps/posts/post-data`}>Post</MenuItem>}
              {hasPermission("happening_story:view") && <MenuItem href={`/${locale}/apps/posts/post-story`}>Story</MenuItem>}
              {hasPermission("happening_polls:view") && <MenuItem href={`/${locale}/apps/posts/polls-data`}>Polls</MenuItem>}
              {hasPermission("happening_manage:view") && <MenuItem href={`/${locale}/apps/posts/reaction`}>Manage Reactions</MenuItem>}
            </SubMenu>}

            {(hasPermission("happening_post_approve:view") || hasPermission("happening_story_approve:view") || hasPermission("happening_polls_approve:view")) && <SubMenu label={'Approval'} >
              {hasPermission("happening_post_approve:view") && <MenuItem href={`/${locale}/apps/posts/approvel/postapprovel`}>Post Approval</MenuItem>}
              {hasPermission("happening_story_approve:view") && <MenuItem href={`/${locale}/apps/posts/approvel/storyapprovel`}>Story Approval</MenuItem>}
              {hasPermission("happening_polls_approve:view") && <MenuItem href={`/${locale}/apps/posts/approvel/pollsapprovel`}>Polls Approval</MenuItem>}
            </SubMenu>}

            {(hasPermission("happening_post_report:view") || hasPermission("happening_comment_report:view") || hasPermission("happening_polls_report:view")) && <SubMenu label={'Report'} >
              {hasPermission("happening_post_report:view") && <MenuItem href={`/${locale}/apps/posts/reports/report-data`}>Reported Post</MenuItem>}
              {hasPermission("happening_comment_report:view") && <MenuItem href={`/${locale}/apps/posts/reports/report-comment`}>Reported Comment</MenuItem>}
              {hasPermission("happening_polls_report:view") && <MenuItem href={`/${locale}/apps/posts/reports/report-polls`}>Reported Polls</MenuItem>}
            </SubMenu>}
          </SubMenu>} */}

        {/* <SubMenu label="Premium Listing" icon={<i className="tabler-currency-rupee" size={20} />}>
          <SubMenu label="Paid Listing">
            <SubMenu label={'Master'}>
              <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/add-package`}>Paid Package</MenuItem>
            </SubMenu>
            <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/add-paid-listing`}>All Paid Listings</MenuItem>
          </SubMenu>

          <SubMenu label="Fixed Listing">
            <SubMenu label={'Master'}>
              <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/add-package`}>Fixed Package</MenuItem>
            </SubMenu>
            <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/add-fixed-listing`}>All Fixed Listings</MenuItem>
          </SubMenu>
          <SubMenu label="Banner Listing">
            <SubMenu label={'Master'}>
              <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/add-package`}>Banner Package</MenuItem>
            </SubMenu>
            <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/add-banner`}>All Banners Listings</MenuItem>
          </SubMenu>

          <SubMenu label={'Approval'}>
             <MenuItem href={`/${locale}/apps/premium-listing/paid-listing/paid-listing-approvel`}>Paid Listing </MenuItem>
             <MenuItem href={`/${locale}/apps/premium-listing/fixed-listing/approvel-fixed-listing`}>Fiexd Listing</MenuItem>
             <MenuItem href={`/${locale}/apps/premium-listing/banner-listing/banner-approvel`}>Banner Listing</MenuItem>
            </SubMenu>
        </SubMenu> */}

        {/* Posts */}
        {/* Repost  ti-label-important */}
        {/* Approval  -location-check */}
        {/* Dasbord */}

        {/* <SubMenu label={'Happening'} icon={<i className='tabler-social' />}>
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

        </SubMenu> */}

        {/* Posts */}
        {/* Repost  ti-label-important */}

        {/* Approval  -location-check */}
        {/* Repost  ti-label-important */}
        {/* Approval  -location-check */}





        <MenuItem href={`/${locale}/apps/premium-listing/test`} icon={<i className='tabler-currency-rupee' size={20} />}>
          Test Premium Listing
        </MenuItem>




      </Menu>
      {/* </Menu> */}
    </ScrollWrapper>
  )
}
export default VerticalMenu
