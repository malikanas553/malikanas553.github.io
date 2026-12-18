// Personal info, experience and skills.
// Content comes only from Malik's CV and his previous portfolio.

export const profile = {
  name: 'Malik Babiker',
  role: 'Embedded Software Engineer',
  email: 'malikanas553@gmail.com',
  github: 'https://github.com/malikanas553',
  linkedin: 'https://www.linkedin.com/in/malik-babiker-8b5b2a234',
  cv: 'https://drive.google.com/file/d/1teh6vFZiOpYGnIyKZs0_gs75dPg_s0kh/view',
  photo: '/media/profile-removebg.png',
  about: [
    'Electrical and Electronic Engineering graduate from Coventry University: batch valedictorian, First Class Honours.',
    'I focus on embedded software development, firmware engineering and digital design. I’m currently an Embedded Engineer Intern at Warning Machines in Sofia, working on wireless charging, a VTOL drone and an ESP32 air-quality monitor.',
  ],
  stats: [
    { value: '1st', label: 'Class Honours' },
    { value: 'Valedictorian', label: 'Coventry University' },
    { value: 'Top 10%', label: 'IEEEXtreme 18.0' },
    { value: '2×', label: 'Top EEE project, TKH Expo' },
  ],
};

export interface Role {
  title: string;
  org: string;
  date: string;
  /** Which "channel" this sits on in the timeline */
  kind: 'work' | 'edu' | 'lead';
  points: string[];
}

export const timeline: Role[] = [
  {
    title: 'Embedded Engineer Intern',
    org: 'Warning Machines, Sofia, Bulgaria',
    date: 'Sep 2026 – Present',
    kind: 'work',
    points: [
      'Integrated wireless charging functionality into portable MP3 music players',
      'Contributing to the development of a VTOL drone, focusing on embedded hardware and system integration',
      'Developing an ESP32-based air quality monitoring system for environmental sensing and real-time data monitoring',
    ],
  },
  {
    title: 'B.Eng. Electrical and Electronic Engineering',
    org: 'Coventry University',
    date: 'Sep 2023 – May 2026',
    kind: 'edu',
    points: ['Batch Valedictorian', 'Classification: First Class Honours (Excellent)'],
  },
  {
    title: 'Course Representative',
    org: 'The Knowledge Hub Universities (TKH / Coventry University)',
    date: 'Sep 2024 – May 2026',
    kind: 'lead',
    points: [
      'Liaison between students and faculty, communicating academic concerns and feedback',
      'Collected and analyzed student feedback through surveys to identify course improvements',
      'Represented student perspectives in Board of Study meetings',
    ],
  },
  {
    title: 'Vice President',
    org: 'TKH Robotics Club, Cairo',
    date: 'Sep 2024 – May 2025',
    kind: 'lead',
    points: [
      'Led a team of 40+ students across 6 committees',
      'Organized 6+ workshops, guiding members from beginner to building line-following robots',
      'Conducted the club’s first ever line follower competition',
    ],
  },
  {
    title: 'Back End Developer Intern',
    org: 'Etooplay Information Technology (remote)',
    date: 'Nov 2023 – Apr 2024',
    kind: 'work',
    points: [
      'Developed and optimized back-end APIs for various platforms',
      'Improved data processing, search efficiency, and system security',
      'Streamlined administrative and user management functionalities',
    ],
  },
  {
    title: 'Electrical and Electronics Engineering',
    org: 'University of Khartoum, Sudan',
    date: 'Dec 2019 – Apr 2023',
    kind: 'edu',
    points: ['Transferred to Coventry University'],
  },
  {
    title: 'Conference Team Member',
    org: 'EEESE, Khartoum',
    date: 'Jun 2022 – Mar 2023',
    kind: 'lead',
    points: [
      'Helped organize the 2022 EEESE hackathon',
      'Supervised participating teams and provided on-site hardware and software troubleshooting',
    ],
  },
  {
    title: 'Event Organizer',
    org: 'IndabaX 2022, Khartoum',
    date: 'Nov 2022',
    kind: 'lead',
    points: ['Managed attendee registration and reception, logistics and venue setup'],
  },
];

export interface SkillGroup {
  bus: string;
  name: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { bus: 'PA', name: 'Programming', items: ['Embedded C/C++', 'Python', 'VHDL', 'JavaScript', 'PHP', 'MySQL'] },
  { bus: 'PB', name: 'MCUs & RTOS', items: ['ARM Cortex-M', 'AVR', 'FreeRTOS', 'FPGA'] },
  { bus: 'PC', name: 'Protocols', items: ['UART', 'SPI', 'I²C', 'CAN', 'LIN'] },
  { bus: 'PD', name: 'Hardware tools', items: ['Altium Designer', 'LTSpice'] },
  { bus: 'PE', name: 'Tooling', items: ['Git / GitHub', 'Linux', 'CMake', 'Buildroot', 'Yocto', 'Microsoft Office'] },
  { bus: 'PF', name: 'Languages', items: ['Arabic (native)', 'English (C1)'] },
];

export const awards = [
  { date: 'May 2025', title: 'TKH Engineering Expo 2025 — Top EEE Project' },
  { date: 'Oct 2024', title: 'IEEEXtreme 18.0 — Top 10% worldwide' },
  { date: 'May 2024', title: 'TKH Engineering Expo 2024 — Top EEE Project' },
  { date: '', title: 'IELTS Academic — overall band 8.0' },
  { date: '', title: 'High school batch valedictorian, 8 A*s in O-Levels' },
];
