// Next Imports
import { useParams, usePathname } from 'next/navigation'

// MUI Imports
import { useTheme } from '@mui/material/styles'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Component Imports
import { Menu, SubMenu, MenuItem, MenuSection } from '@menu/vertical-menu'
import menuConfig from '@/configs/verticalMenu.json'

// import { GenerateVerticalMenu } from '@components/GenerateMenu'
// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
// import { TbAd, TbCalendar, TbMail, TbSpeakerphone, TbTicket } from 'react-icons/tb'

// Styled Component Imports
import StyledVerticalNavExpandIcon from '@menu/styles/vertical/StyledVerticalNavExpandIcon'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import menuSectionStyles from '@core/styles/vertical/menuSectionStyles'
import { useAuth } from '@/contexts/AuthContext'
// import EventIcon from '@mui/icons-material/Event'
// import {
//   BarChart2,
//   BookOpenCheck,
//   BrainCircuit,
//   CalendarDays,
//   CheckCircle,
//   FileCheck,
//   FileQuestion,
//   ListTree,
//   Mail,
//   Puzzle,
//   Settings,
//   Trophy
// } from 'lucide-react'
// import TrackChangesIcon from '@mui/icons-material/TrackChanges'
import { icon } from 'leaflet'
// Icon component mapping for JSON-defined iconComponent values
import EventIcon from '@mui/icons-material/Event'
import TrackChangesIcon from '@mui/icons-material/TrackChanges'
import { TbAd, TbCalendar, TbMail, TbSpeakerphone, TbTicket } from 'react-icons/tb'
import {
  BarChart2,
  BookOpenCheck,
  BrainCircuit,
  CalendarDays,
  CheckCircle,
  FileCheck,
  FileQuestion,
  ListTree,
  Mail,
  Puzzle,
  Settings,
  Trophy
} from 'lucide-react'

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

  // Permission helper
  const canAccess = perms => !perms || !perms.length || perms.some(p => {
    console.log("permussu", p);
    return hasPermission(p)
  })

  // Map string key to React component or class-based icon
  const resolveIcon = item => {
    if (item.iconComponent) {
      const map = {
        EventIcon: <EventIcon size={20} />,
        TrackChangesIcon: <TrackChangesIcon />,
        TbTicket: <TbTicket size={20} />,
        TbAd: <TbAd size={20} />,
        TbCalendar: <TbCalendar size={20} />,
        TbMail: <TbMail size={20} />,
        TbSpeakerphone: <TbSpeakerphone size={20} />,
        FileQuestion: <FileQuestion size={20} />,
        BookOpenCheck: <BookOpenCheck size={20} />,
        Trophy: <Trophy size={20} />,
        BrainCircuit: <BrainCircuit size={20} />,
        Puzzle: <Puzzle size={20} />,
        CheckCircle: <CheckCircle size={20} />,
        BarChart2: <BarChart2 size={20} />,
        SettingsIcon: <Settings size={20} />
      }
      return map[item.iconComponent] || undefined
    }
    if (item.icon) return <i className={item.icon} />
    return undefined
  }

  // Build locale aware href with optional employee suffix logic
  const buildHref = item => {
    if (!item.href) return '#'
    let base = `/${locale}/${item.href.startsWith('/') ? '' : '/'}${item.href.replace(/^\//, '')}`
    if (item.employeeSuffix && user?.userType === 'Employee') {
      base = `${base}/${user?.userId?._id}`
    }
    return base
  }

  // Active URL logic (supports contains or base arrays)
  const buildActiveUrl = item => {
    const active = []
    if (item.activeUrlBase && Array.isArray(item.activeUrlBase)) {
      active.push(...item.activeUrlBase.map(p => `/${locale}${p}`))
    }
    if (item.activeUrlContains && Array.isArray(item.activeUrlContains)) {
      // For contains we push current pathname if it includes pattern so component stays active
      item.activeUrlContains.forEach(pattern => {
        if (pathname.includes(pattern)) active.push(pathname)
      })
    }
    return active.length ? active : undefined
  }

  const renderMenuNodes = (items = []) => {
    return items
      .filter(item => canAccess(item.permissions))
      .map((item, idx) => {
        const key = `${item.label}-${idx}`
        if (item.type === 'submenu') {
          // Recursively filter children
          const children = renderMenuNodes(item.children || [])
          if (!children.length) return null
          return (
            <SubMenu key={key} label={item.label} icon={resolveIcon(item)}>
              {children}
            </SubMenu>
          )
        }
        if (item.type === 'item') {
          return (
            <MenuItem
              key={key}
              href={buildHref(item)}
              icon={resolveIcon(item)}
              exactMatch={item.exactMatch !== undefined ? item.exactMatch : true}
              activeUrl={buildActiveUrl(item)}
            >
              {item.label}
            </MenuItem>
          )
        }
        return null
      })
  }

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
        {renderMenuNodes(menuConfig)}

        {/* Start User side bar */}
        {/* {(hasPermission('user_create_user:add') ||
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
          )} */}
        {/* End User side bar */}

        {/* All legacy hard-coded menu items removed (now driven by JSON). */}





















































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






        {/* <MenuItem href={`/${locale}/apps/premium-listing/test`} icon={<i className='tabler-currency-rupee' size={20} />}>
          Test Premium Listing
        </MenuItem> */}



      </Menu>
      {/* </Menu> */}
    </ScrollWrapper>
  )
}
export default VerticalMenu
