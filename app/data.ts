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
    link: 'mailto:me@deepgoyal.com',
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

export const EMAIL = 'me@deepgoyal.com'
