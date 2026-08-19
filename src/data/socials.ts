export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
  handle: string;
  primary?: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    platform: "Facebook Messenger",
    url: "https://m.me/najmulzayan",
    iconName: "MessageCircle",
    handle: "@najmulzayan",
    primary: true
  },
  {
    platform: "Email",
    url: "mailto:najmulzayanx@gmail.com",
    iconName: "Mail",
    handle: "najmulzayanx@gmail.com",
    primary: true
  },
  {
    platform: "Facebook",
    url: "https://facebook.com/najmulzayan",
    iconName: "Facebook",
    handle: "Najmul Zayan",
    primary: true
  },
  {
    platform: "Instagram",
    url: "https://instagram.com/najmulzayan",
    iconName: "Instagram",
    handle: "@najmulzayan",
    primary: true
  },
  {
    platform: "TikTok",
    url: "https://tiktok.com/@najmulzayan",
    iconName: "TikTok",
    handle: "@najmulzayan",
    primary: true
  },
  {
    platform: "GitHub",
    url: "https://github.com/najmulzayan",
    iconName: "Github",
    handle: "@najmulzayan",
    primary: true
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/najmulzayan",
    iconName: "Linkedin",
    handle: "Najmul Zayan",
    primary: true
  },
  {
    platform: "Twitter",
    url: "https://twitter.com/najmulzayan",
    iconName: "Twitter",
    handle: "@najmulzayan",
    primary: true
  },
  {
    platform: "Reddit",
    url: "https://reddit.com/user/najmulzayan",
    iconName: "Reddit",
    handle: "u/najmulzayan",
    primary: true
  },
  {
    platform: "Snapchat",
    url: "https://snapchat.com/add/najmulzayan",
    iconName: "Snapchat",
    handle: "najmulzayan",
    primary: true
  },
  {
    platform: "Portfolio",
    url: "#projects",
    iconName: "Briefcase",
    handle: "My Projects",
    primary: true
  },
  {
    platform: "Website",
    url: "https://najmulzayan.github.io",
    iconName: "Rocket",
    handle: "najmulzayan.github.io",
    primary: true
  }
];

