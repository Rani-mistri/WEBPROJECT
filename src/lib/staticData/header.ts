
import { UserGroupIcon } from '@heroicons/react/16/solid'
import { BeakerIcon, HeartIcon, ShieldCheckIcon } from 'lucide-react'

 export const menuSections = [
  {
    title: "Who we are?",
    items: [
      {
        name: 'Our Mission',
        description: 'Empowering lives through sustainable action.',
        href: '/about',
        icon: HeartIcon,
      },
      {
        name: 'Transparency',
        description: '100% contributions reach those in need.',
        href: '/why-us',
        icon: ShieldCheckIcon,
      },
      {
        name: 'Success Stories',
        description: 'Real-world impact globally.',
        href: '/impact',
        icon: UserGroupIcon,
      },
    ]
  },
  {
    title: "What We Do?",
    items: [
      {
        name: 'Programs',
        description: 'Helping communities grow.',
        href: '#',
        icon: BeakerIcon,
      },
      {
        name: 'Campaigns',
        description: 'Active social initiatives.',
        href: '#',
        icon: HeartIcon,
      },
    ]
  },
  {
    title: "Get Involved",
    items: [
      {
        name: 'Volunteer',
        description: 'Join our mission.',
        href: '#',
        icon: UserGroupIcon,
      },
      {
        name: 'Donate',
        description: 'Support financially.',
        href: '#',
        icon: HeartIcon,
      },
    ]
  },
  {
    title: "Resources",
    items: [
      {
        name: 'Blog',
        description: 'Latest updates.',
        href: '#',
        icon: BeakerIcon,
      },
      {
        name: 'Reports',
        description: 'Transparency reports.',
        href: '#',
        icon: ShieldCheckIcon,
      },
    ]
  }
]
