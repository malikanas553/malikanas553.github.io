import ProjectCard from '../components/ProjectCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import seatHeatersImg from '../assets/Seat-Heaters.jpg';
import armCortexImg from '../assets/arm-cortex-m.jpg';
import layoutScreenshot from '../assets/Layout_Screenshot.png';
import doorLockImg from '../assets/Door-Lock-System.jpg';
import StopWatch from '../assets/Dual-Mode-Stopwatch.jpg';

export default function ElectricalProjects() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  const projects = [
    {
      title: "Seat Heater Control System (TM4C)",
  overview: "Designed and implemented a real-time seat heater control system on a TM4C microcontroller using FreeRTOS, ensuring reliable temperature regulation, responsive user interaction, and robust system diagnostics.",
  tech: [
    "ARM Cortex-M",
    "TM4C Microcontroller",
    "Embedded C",
    "FreeRTOS",
  ],
  highlights: [
    "Designed a multitasking architecture using FreeRTOS with dedicated tasks for temperature control, diagnostics timing, and user input handling",
    "Integrated ADC for real-time temperature sensing and closed-loop heater control",
    "Utilized GPT timers for periodic system diagnostics and fault monitoring",
    "Implemented UART-based communication to display system status, temperature readings, and diagnostic feedback",
    "Ensured real-time performance, task synchronization, and system stability under embedded constraints"
  ],
  image: seatHeatersImg,
  github: "https://github.com/malikanas553/Seat-Heat-Control-System",
    },
    {
      title: "SysTick Timer and NVIC Drivers (TM4C)",
      overview: "Designed and implemented portable and configurable SysTick Timer and NVIC drivers in C, enabling precise timing control and flexible interrupt management across ARM-based microcontrollers.",
      tech: ["ARM Cortex-M",
    "TM4C Microcontroller",
    "Embedded C",],
      highlights: [
    "Developed configurable SysTick Timer driver supporting accurate delays and periodic task scheduling",
    "Implemented portable NVIC driver enabling flexible interrupt configuration and priority management",
    "Designed drivers to be compatible with multiple ARM Cortex-M architectures",
    "Ensured scalability, modularity, and code reusability for diverse embedded applications",
    "Optimized low-level drivers for reliable real-time performance and minimal overhead"
      ],
      image: armCortexImg,
      github: "https://github.com/malikanas553/ARM-DRIVERS"
    },
    {
     title: "Arduino Motor Shield",
  overview: "Designed and developed a custom Arduino Motor Shield PCB using Altium Designer to enable efficient and reliable DC motor control for embedded systems projects.",
  tech: [
    "Arduino",
    "Altium Designer",
    "PCB Design",
    "DC Motor Control",
    "Embedded Systems",
    "Proteus Simulation"
  ],
  highlights: [
    "Designed a custom Arduino Motor Shield PCB for efficient DC motor control in embedded applications.",
    "Created detailed schematic diagrams and optimized PCB layouts using Altium Designer.",
    "Ensured reliable motor operation, proper power routing, and ease of integration with Arduino platforms.",
    "Simulated and validated motor control behavior and circuit functionality using Proteus before hardware fabrication.",
    "Applied best practices in PCB design including component placement, signal integrity, and manufacturability considerations."
  ],
  image: layoutScreenshot,
  github: "https://github.com/malikanas553/Arduino-Motor-Shield",
    },
    {
      title: "Door Locker Security System (ATmega32)",
      overview: "Designed and implemented a secure door locker system using dual ATmega32 microcontrollers with password-based authentication and real-time security monitoring.",
      tech: [
        "AVR ATmega32",
        "Embedded C",
        "Proteus",
        "UART",
        "Eclipse"
  ],
  highlights: [
    "Implemented a dual-microcontroller architecture using two ATmega32 MCUs communicating via UART.",
    "Developed EEPROM-based password storage for secure authentication.",
    "Integrated alarm and buzzer for unauthorized access detection.",
    "Implemented MCAL drivers including GPIO, PWM, timers, TWI, and UART.",
    "Developed HAL drivers for keypad, LCD, DC motor, buzzer, PIR sensor, and external EEPROM.",
    "Simulated and verified the complete system using Proteus before hardware deployment."
  ],
  image: doorLockImg,
  github: "https://github.com/malikanas553/Door-Lock-Security-System",
    },
    {
     title: "Dual-Mode Stopwatch (ATmega32)",
overview: "Designed and implemented a dual-mode stopwatch system on ATmega32 featuring both count-up (stopwatch) and count-down (timer) modes with real-time display, manual time adjustment, and alarm triggering at timeout.",
tech: [
  "AVR ATmega32",
  "Embedded C",
  "Proteus",
  "Timers",
  "External Interrupts",
  "Eclipse"
],
highlights: [
  "Implemented two operating modes: Count-Up (stopwatch) and Count-Down (timer), switchable via push button.",
  "Designed a 6-digit multiplexed 7-segment display interface for real-time HH:MM:SS visualization.",
  "Configured Timer1 in CTC mode to generate a precise 1-second interrupt for time updates.",
  "Implemented pause/resume/reset control using external interrupts: INT1 (pause), INT2 (resume), INT0 (reset).",
  "Developed manual time adjustment (hours/minutes/seconds) while the system is paused using dedicated buttons.",
  "Integrated LED mode indicators (count-up vs count-down) and a buzzer alarm that activates when countdown reaches 00:00:00.",
  "Built and verified the full design using Proteus simulation including the circuit, display multiplexing, and button interactions."
],
  image: StopWatch,
  github: "https://github.com/malikanas553/Dual-Mode-Stopwatch",
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div ref={headerRef} className={headerVisible ? 'fade-in-down' : 'opacity-0'}>
            <h2 className="text-4xl font-bold text-slate-800 mb-4 text-center">Projects</h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              A portfolio of embedded systems projects showcasing embedded software, firmware development, FPGA design, and digital systems architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
