export interface NavLink {
  label: string;
  href: string;
  subLabel?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  iconName: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects', subLabel: 'Showcase' },
  { label: 'About', href: '/about', subLabel: 'Process' },
  { label: 'Contact', href: '/contact', subLabel: 'Initialize' },
];

export const personalInfo = {
  name: 'HIMANSHU',
  fullName: 'Himanshu Karnwal',
  email: 'contact@himanshu.me',
  location: 'New Delhi',
  role: 'Frontend Developer',
  tagline: 'Developing high-impact digital experiences with precision and passion.',
  brandName: 'HIMANSHU DESIGNSTUDIO',
};

export const socialLinks: SocialLink[] = [
  { 
    label: 'GitHub', 
    href: 'https://github.com/rahulsharma-dct',
    iconName: 'github'
  },
  { 
    label: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/himanshukarnwal/',
    iconName: 'linkedin'
  }
];
