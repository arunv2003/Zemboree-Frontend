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
  { name: 'blog', submodules: [{ name: 'master', permissions: ['view', 'add', 'edit', 'delete'] }, { name: 'all_blogs', permissions: ['view', 'add', 'edit', 'delete', 'global_view'] }] },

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


  // utsav module
  {
    name: 'utsav', submodules: [
      { name: 'banner', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'promotional_banner', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'manage_utsav', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'vendor_wise_utsav', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'approval', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'master', permissions: ['view', 'add', 'edit', 'delete'] }
    ]
  },

  // announce module
  { name: 'announce', permissions: ['view', 'add', 'edit', 'delete'] },

  // newsletter module  
  { name: 'newsletter', permissions: ['view', 'add', 'edit', 'delete'] },

  // quiz module
  {
    name: 'quiz', submodules: [
      { name: 'quiz_type', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'category', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'sub_category', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'manage_level', permissions: ['view', 'add', 'edit', 'delete'] },
      { name: 'question', permissions: ['view', 'edit', 'delete'] },
      { name: 'question_report', permissions: ['view'] },
      { name: 'daily_quiz', permissions: ['view', 'add', 'edit', 'delete'] },

    ]
  },

]



