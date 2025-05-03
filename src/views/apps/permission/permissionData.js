// export const MODULES = ['employees', 'todos', 'projects', 'tasks','role']
// export const PERMISSIONS = ['view', 'edit', 'delete', 'add', 'global_view']


export const MODULES = [
    {
      name: 'employees',
      submodules: [
        { name: 'master', permissions: ['view', 'add','edit','delete'] },
        { name: 'all_employees', permissions: ['view', 'edit', 'delete','add'] }
      ]
    },
    {
      name: 'todos',
      submodules: [
        { name: 'master', permissions: ['view', 'add','edit','delete'] },
        { name: 'all_todo', permissions: ['view', 'edit', 'delete','add'] }
      ]
    //   permissions: ['view', 'add', 'edit']
    },
    {
      name: 'role',
      permissions: ['view', 'add', 'edit', 'delete']
    }
  ]
  