import avatarImage from './assets/avatar.png'

export const CONFIG = {
  profile: {
    name: 'Junhyeok Park',
    image: avatarImage,
    role: 'Developer',
    bio: '개발 블로그입니다.',
    email: 'dev.junhyeokpark@gmail.com',
    linkedin: 'jhpark1227',
    github: 'jhpark1227',
    instagram: '',
  },
  projects: [] as { name: string; href: string }[],
  blog: {
    title: "Junhyeok's Blog",
    description: 'welcome to blog!',
    scheme: 'light' as const,
  },
  link: 'https://blog.example.com',
  since: 2024,
  lang: 'ko-KR',
}
