import React from 'react';
import {
    HomeIcon,
    UsersIcon,
    CubeIcon,
    Squares2X2Icon,
    ArrowsRightLeftIcon,
    DocumentTextIcon,
    UserGroupIcon,
    Cog6ToothIcon,
    CreditCardIcon,
} from '@heroicons/react/24/outline';
import { PermissionKey } from './permission.constants';

export const DASHBOARD_ROOT = '/dashboard';

export interface DashboardLink {
    href: string;
    icon: React.ReactNode;
    text: string;
    permissionKey: PermissionKey;
}

export interface DashboardSection {
    title: string;
    links: DashboardLink[];
}

export const getDashboardSections = (root: string): DashboardSection[] => [
    {
        title: 'MENU',
        links: [
            {
                href: root,
                icon: <HomeIcon className='size-5' />,
                text: 'Dashboard',
                permissionKey: PermissionKey.DASHBOARD,
            },
            {
                href: `${root}/users`,
                icon: <UsersIcon className='size-5' />,
                text: 'Users',
                permissionKey: PermissionKey.USERS,
            },
            {
                href: `${root}/trips`,
                icon: <CubeIcon className='size-5' />,
                text: 'Trips',
                permissionKey: PermissionKey.TRIPS,
            },
            {
                href: `${root}/categories`,
                icon: <Squares2X2Icon className='size-5' />,
                text: 'Categories',
                permissionKey: PermissionKey.CATEGORIES,
            },
            {
                href: `${root}/transactions`,
                icon: <ArrowsRightLeftIcon className='size-5' />,
                text: 'Transactions',
                permissionKey: PermissionKey.TRANSACTIONS,
            },
            {
                href: `${root}/pricing`,
                icon: <CreditCardIcon className='size-5' />,
                text: 'Pricing',
                permissionKey: PermissionKey.PRICING,
            },
        ],
    },
    {
        title: 'SYSTEM',
        links: [
            {
                href: `${root}/system-logs`,
                icon: <DocumentTextIcon className='size-5' />,
                text: 'System Logs',
                permissionKey: PermissionKey.SYSTEM_LOGS,
            },
            {
                href: `${root}/user-management`,
                icon: <UserGroupIcon className='size-5' />,
                text: 'User Management',
                permissionKey: PermissionKey.USER_MANAGEMENT,
            },
            {
                href: `${root}/settings`,
                icon: <Cog6ToothIcon className='size-5' />,
                text: 'Settings',
                permissionKey: PermissionKey.SETTINGS,
            },
        ],
    },
];

export const DASHBOARD_SECTIONS: DashboardSection[] = getDashboardSections(DASHBOARD_ROOT);
