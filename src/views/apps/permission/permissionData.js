// export const MODULES = ['employees', 'todos', 'projects', 'tasks','role']

import AnnounceService from "@/services/announce/services"

// export const PERMISSIONS = ['view', 'edit', 'delete', 'add', 'global_view']
export const PERMISSIONS = ['view', 'edit', 'delete', 'add', 'global_view']


export const MODULES = [
  {
    name: 'employees',
    submodules: [
      { name: 'master', permissions: ['view', 'add', 'edit', 'delete', 'global_view'] },
      { name: 'all_employees', permissions: ['view', 'add', 'edit', 'delete', 'global_view'] }
    ]
  },
  {
    name: 'todos',
    submodules: [
      // { name: 'master', permissions: ['view', 'add','edit','delete', 'global_view'] },
      { name: 'all_todo', permissions: ['view'] }
    ]
    //   permissions: ['view', 'add', 'edit']
  },
  {
    name: 'role',
    permissions: ['view', 'add', 'edit', 'global_view']
  },
  {
    name: 'bug', submodules: [
      { name: 'all_bugs', permissions: ['view', 'add', 'edit', 'delete', 'global_view'] },
      { name: 'category', permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },
  {
    name: 'user', submodules: [
      { name: 'all_users', permissions: ['view', 'edit', 'delete', 'global_view'] },
      { name: 'create_user', permissions: ['add'] },
      { name: "user_master", permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },
  { name: 'location_master', permissions: ['view', 'add', 'edit', 'delete'] },
  {
    name: 'blog', submodules: [
      { name: 'master', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'all_blogs', permissions: ['view', 'add', 'edit', 'delete', 'global_view'] },
      { name: "approve", permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },

  // spritual mmodule
  {
    name: 'hinduism', submodules: [
      { name: "manage_temple", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "manage_content", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "festival", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "live_darshan", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "setting", permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },


  //keywords

  {
    name: 'keywords', submodules: [
      { name: "manage", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "import", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "report", permissions: ['view', 'add', 'edit', 'delete'] },
    ]
  },
  {
    name: 'happening', submodules: [
      { name: "post", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "story", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "polls", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "manage", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "post_approve", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "story_approve", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "polls_approve", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "post_report", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "comment_report", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "polls_report", permissions: ['view', 'add', 'edit', 'delete'] },
    ]
  },
  {
    name: 'hinduism', submodules: [
      { name: "manage_temple", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "manage_content", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "hinduism_festival", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "hinduism_live_darshan", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "hinduism_setting", permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },
  //Support System
  {
    name: 'support_system',
    submodules: [
      { name: "all_tickets", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'master', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "new_tickets", permissions: ['view', 'add', 'edit', 'delete'] },
      { name: "predefined_reply", permissions: ['view', 'add', 'edit', 'delete'] },
    ]
  },
  {
    name: 'product',
    submodules: [
      { name: "update_product", permissions: ['edit'] },
      { name: 'manage_product_group', permissions: ['add', 'edit', 'delete'] },
    ]
  },
  {
    name: 'listing',
    submodules: [
      { name: 'all_listing', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'update_listing', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'add_listing', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'listing_approval', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'master', permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  }

]
