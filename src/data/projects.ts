// Single source of truth for every project on the site.
// Content comes only from Malik's CV and his previous portfolio (plus the
// GitHub repos of the two live web projects).
// To add a project: append an entry. Embedded projects become chips on the 3D board;
// web projects with a `live` URL become tabs in the 3D computer's browser.

export type Category = 'embedded' | 'web';

export interface Block {
  label: string;
  sub?: string;
}

export interface Project {
  id: string;
  title: string;
  /** Reference designator shown on the chip, e.g. U1 */
  ref: string;
  category: Category;
  year?: string;
  short: string;
  overview: string;
  stack: string[];
  highlights: string[];
  /** Signal path shown as a block diagram */
  architecture?: Block[];
  image?: string;
  repo?: string;
  live?: string;
  /** Static capture of the live site, used on phones in the 3D computer */
  screenshot?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'predictive-maintenance',
    title: 'Edge-Deployed Predictive Maintenance',
    ref: 'U1',
    category: 'embedded',
    year: 'Sep 2025 – May 2026',
    short: 'Vibration-based fault detection for rotating machinery, running on an STM32. 95% accuracy.',
    overview:
      'Real-time vibration acquisition and DSP on an STM32 MCU, with a custom 3D-printed motor testbench for collecting data, reaching 95% accuracy in binary fault classification for rotating machinery.',
    stack: ['STM32', 'Embedded C/C++', 'MATLAB', 'Python', 'DSP'],
    highlights: [
      'Developed a DSP pipeline featuring FFT frequency analysis and Butterworth bandpass filtering for vibration profiling',
      'Implemented embedded firmware and application logic on an STM32 MCU for real-time signal acquisition',
      'Designed a custom 3D-printed motor testbench enabling reliable sensor mounting and vibration data collection',
      'Achieved 95% accuracy in binary fault classification for rotating machinery',
    ],
    architecture: [
      { label: 'Motor testbench', sub: '3D-printed' },
      { label: 'STM32', sub: 'acquisition' },
      { label: 'Bandpass', sub: 'Butterworth' },
      { label: 'FFT', sub: 'profiling' },
      { label: 'Classifier', sub: '95% acc.' },
    ],
    featured: true,
  },
  {
    id: 'seat-heater',
    title: 'Seat Heater Control System (TM4C)',
    ref: 'U2',
    category: 'embedded',
    short: 'Task-based seat heater controller on TM4C with FreeRTOS: regulation, diagnostics and user input.',
    overview:
      'A real-time seat heater control system on a TM4C microcontroller using FreeRTOS, ensuring reliable temperature regulation, responsive user interaction, and robust system diagnostics.',
    stack: ['TM4C', 'ARM Cortex-M4', 'FreeRTOS', 'Embedded C', 'ADC', 'GPT', 'UART'],
    highlights: [
      'Designed and implemented a seat heater control system on TM4C using FreeRTOS with a task-based architecture',
      'Developed dedicated tasks for temperature regulation, diagnostics timing, and user input handling',
      'Integrated ADC for real-time temperature sensing and monitoring',
      'Utilized GPT timers for system diagnostics and timing control',
      'Implemented UART communication for system status reporting and user feedback',
    ],
    image: '/media/Seat-Heaters.jpg',
    repo: 'https://github.com/malikanas553/Seat-Heat-Control-System',
    featured: true,
  },
  {
    id: 'arm-drivers',
    title: 'ARM Cortex-M4 SysTick & NVIC Drivers (TM4C)',
    ref: 'U3',
    category: 'embedded',
    short: 'Bare-metal SysTick timer and NVIC drivers for ARM Cortex-M4 (TM4C).',
    overview:
      'Portable, configurable bare-metal SysTick timer and NVIC drivers in C, enabling precise timing control and flexible interrupt management on ARM Cortex-M4 microcontrollers.',
    stack: ['ARM Cortex-M4', 'TM4C', 'Embedded C', 'Bare-metal'],
    highlights: [
      'Developed bare-metal drivers for the SysTick timer and NVIC on ARM Cortex-M4 (TM4C) microcontrollers',
      'Implemented system timer control including initialization, start/stop, and periodic interrupt generation',
      'Designed interrupt management features including IRQ enable/disable and priority configuration',
      'Configured and controlled ARM system and fault exceptions with priority handling',
    ],
    image: '/media/arm-cortex-m.jpg',
    repo: 'https://github.com/malikanas553/ARM-DRIVERS',
  },
  {
    id: 'motor-shield',
    title: 'Custom Arduino Motor Shield',
    ref: 'U4',
    category: 'embedded',
    short: 'Double-layer, Arduino Uno-compatible DC motor shield PCB designed in Altium.',
    overview:
      'A custom Arduino Motor Shield PCB designed in Altium Designer for efficient and reliable DC motor control, simulated in Proteus before hardware implementation.',
    stack: ['Altium Designer', 'Proteus', 'PCB Design', 'Arduino'],
    highlights: [
      'Designed and developed a custom Arduino Motor Shield PCB for efficient DC motor control',
      'Created the schematic and a double-layer PCB layout compatible with Arduino Uno',
      'Simulated and validated circuit behavior using Proteus prior to hardware implementation',
    ],
    image: '/media/Layout_Screenshot.png',
    repo: 'https://github.com/malikanas553/Arduino-Motor-Shield',
  },
  {
    id: 'door-lock',
    title: 'Door Locker Security System (ATmega32)',
    ref: 'U5',
    category: 'embedded',
    short: 'Two ATmega32s over UART with password authentication, EEPROM storage and an alarm.',
    overview:
      'A secure door locker system using dual ATmega32 microcontrollers with password-based authentication and real-time security monitoring.',
    stack: ['ATmega32', 'Embedded C', 'UART', 'TWI', 'PWM', 'Proteus'],
    highlights: [
      'Implemented a dual-microcontroller architecture using two ATmega32 MCUs communicating via UART',
      'Developed EEPROM-based password storage for secure authentication',
      'Integrated an alarm and buzzer for unauthorized access detection',
      'Implemented MCAL drivers including GPIO, PWM, timers, TWI, and UART',
      'Developed HAL drivers for keypad, LCD, DC motor, buzzer, PIR sensor, and external EEPROM',
      'Simulated and verified the complete system using Proteus before hardware deployment',
    ],
    image: '/media/Door-Lock-System.jpg',
    repo: 'https://github.com/malikanas553/Door-Lock-Security-System',
  },
  {
    id: 'stopwatch',
    title: 'Dual-Mode Stopwatch (ATmega32)',
    ref: 'U6',
    category: 'embedded',
    short: 'Count-up / count-down timer on ATmega32 with a multiplexed 6-digit 7-segment display.',
    overview:
      'A dual-mode stopwatch on ATmega32 with count-up and count-down modes, real-time display, manual time adjustment, and an alarm at timeout.',
    stack: ['ATmega32', 'Embedded C', 'Timer1 CTC', 'External interrupts', 'Proteus'],
    highlights: [
      'Two operating modes, count-up (stopwatch) and count-down (timer), switchable via push button',
      '6-digit multiplexed 7-segment display for real-time HH:MM:SS',
      'Timer1 in CTC mode generates a precise 1-second interrupt',
      'Pause / resume / reset using external interrupts INT1, INT2 and INT0',
      'Manual hours / minutes / seconds adjustment while paused',
      'LED mode indicators and a buzzer alarm when the countdown reaches 00:00:00',
      'Built and verified in Proteus, including display multiplexing and button interactions',
    ],
    image: '/media/Dual-Mode-Stopwatch.jpg',
    repo: 'https://github.com/malikanas553/Dual-Mode-Stopwatch',
  },
  {
    id: 'etech',
    title: 'eTech — E-Learning Landing',
    ref: 'W1',
    category: 'web',
    short: 'E-learning landing page built with Laravel 12.',
    overview: 'An e-learning landing page built with Laravel 12.',
    stack: ['Laravel 12', 'PHP', 'Blade'],
    highlights: [],
    repo: 'https://github.com/malikanas553/etech',
    live: 'https://malikanas553.github.io/etech/',
    screenshot: '/media/etech.png',
    featured: true,
  },
  {
    id: 'urit',
    title: 'URIT — Landing Page',
    ref: 'W2',
    category: 'web',
    short: 'Landing page built with Laravel, Blade and Tailwind, deployed to GitHub Pages.',
    overview: 'A landing page built with Laravel, Blade and Tailwind CSS, deployed to GitHub Pages.',
    stack: ['Laravel', 'Blade', 'Tailwind CSS', 'GitHub Pages'],
    highlights: [],
    repo: 'https://github.com/malikanas553/urit',
    live: 'https://malikanas553.github.io/urit/',
    screenshot: '/media/urit.png',
  },
  {
    id: 'etooplay-apis',
    title: 'Back-End APIs @ Etooplay',
    ref: 'W3',
    category: 'web',
    year: 'Nov 2023 – Apr 2024',
    short: 'Back-end APIs, search and user-management work from a remote internship.',
    overview: 'Back End Developer Intern at Etooplay Information Technology (remote).',
    stack: ['PHP', 'MySQL', 'APIs'],
    highlights: [
      'Developed and optimized back-end APIs for various platforms',
      'Improved data processing, search efficiency, and system security',
      'Streamlined administrative and user management functionalities',
    ],
  },
];
