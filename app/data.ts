type Project = {
  name: string
  description: string
  link: string
  video: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
  isNew?: boolean
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Bentune',
    description:
      'An instruction-tuned large language model that excels in math and logic.',
    link: '/projects/bentune',
    video:
      'https://res.cloudinary.com/dnt3ngxyp/video/upload/v1748353514/BenTune_jlffzg.mp4',
    id: 'project1',
  },
  {
    name: 'Crisis Companion',
    description:
      'An app that helps users stuck in disasters find resources and shelter.',
    link: '/projects/crisis-companion',
    video:
      'https://res.cloudinary.com/dnt3ngxyp/video/upload/v1748337472/HackHarvardLogoScene_mt7aox.mp4',
    id: 'project2',
  },
  {
    name: 'Verbalist.ai',
    description:
      'A VS Code extension that helps disabled users make text edits using their voice.',
    link: '/projects/verbalist',
    video:
      'https://res.cloudinary.com/dnt3ngxyp/video/upload/v1748338298/CalHacksScene_nuali1.mp4',
    id: 'project3',
  },
  {
    name: 'Open Spot Notifier',
    description:
      'A script that notifies ASU students when a class spot opens through discordpy.',
    link: '/projects/open-spot-notifier',
    video:
      'https://res.cloudinary.com/dnt3ngxyp/video/upload/v1748355338/ASUScene_rw1uio.mp4',
    id: 'project4',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Sport Sitters',
    title: 'Software Engineer Intern',
    start: 'Jun 2025',
    end: 'May 2026',
    link: 'work/sport-sitters',
    isNew: true,
    id: 'work3',
  },
  {
    company: 'Arizona State University',
    title: 'Teaching Assistant',
    start: 'Aug 2023',
    end: 'May 2026',
    link: '/work/ta',
    id: 'work4',
  },

  
  {
    company: 'Infomaze Technologies',
    title: 'Software Engineer Intern',
    start: 'Jun 2024',
    end: 'Aug 2024',
    link: '/work/infomaze',
    id: 'work2',
  },
  {
    company: 'ASU Automation projects',
    title: 'Software Engineer Intern',
    start: 'Jan 2023',
    end: 'Dec 2023',
    link: '/work/pnards',
    id: 'work1',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    link: 'mailto:deepgoyal.work@gmail.com',
  },
  {
    label: 'GitHub',
    link: 'https://github.com/deepindots',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/deepindots',
  },
  {
    label: "Resume",
    link: '/DeepGoyal_Resume.pdf'
  }
]

export const EMAIL = 'deepgoyal.work@gmail.com'
