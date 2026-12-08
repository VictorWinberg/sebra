// assets
import {
  IconDashboard,
  IconFile,
  IconLogin2,
  IconMail,
  IconMessageCircle,
  IconSettings,
  IconUser
} from '@tabler/icons-react';
import { LOCAL_MODE } from '@/config';
import { MenuItem } from '.';

// constant
const icons = { IconDashboard, IconFile, IconLogin2, IconMail, IconMessageCircle, IconUser, IconSettings };

// ==============================|| MAIN MENU ITEMS ||============================== //

const main: MenuItem = {
  id: 'main',
  title: 'Meny',
  type: 'group',
  children: [
    {
      id: 'home',
      title: 'Hem',
      type: 'item',
      url: '/home',
      icon: icons.IconDashboard,
      breadcrumbs: false
    },
    {
      id: 'documents',
      title: 'Dokument',
      type: 'item',
      url: '/documents',
      icon: icons.IconFile,
      breadcrumbs: true
    },
    {
      id: 'modules',
      title: 'Moduler',
      type: 'item',
      url: '/modules',
      icon: icons.IconSettings,
      breadcrumbs: true
    },
    // There is nothing to log in to without a backend
    ...(LOCAL_MODE
      ? []
      : ([
          { id: 'divider', type: 'divider' },
          {
            id: 'login',
            title: 'Logga in',
            type: 'item',
            url: '/login',
            icon: icons.IconLogin2
          }
        ] as MenuItem[]))
  ]
};

export default main;
