import { Award, Users, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Extracurriculars() {
  const activities = [
    {
      organization: "TKH Robotics",
  role: "Vice President",
  timeframe: "September 2024 – May 2025",
  location: "Cairo, Egypt",
  achievements: [
    "Led club initiatives by overseeing both technical and administrative activities to enhance member engagement and organizational effectiveness.",
    "Organized and managed a Line Follower Competition, handling event planning, logistics, and participant coordination.",
    "Supported student project development by mentoring members and providing technical guidance.",
    "Fostered a collaborative learning environment that encouraged innovation and teamwork within the club."
  ]
    },
    {
     organization: "EEESE (Electrical and Electronics Engineering Students Exhibition)",
     role: "Conference Team Member",
     timeframe: "June 2022 – March 2023",
     location: "Khartoum, Sudan",
     achievements: [
    "Contributed to organizing the 2022 EEESE hackathon, supporting event operations and coordination.",
    "Supervised participating teams throughout the hackathon to ensure smooth workflow and adherence to event guidelines.",
    "Provided on-site technical troubleshooting and problem-solving support for hardware and software issues faced by participants.",
    "Assisted in creating a productive and supportive environment that enabled teams to focus on innovation and project development."
  ]
    },
    {
      organization: "IndabaX 2022",
      role: "Event Organizer",
      timeframe: "November 2022",
      achievements: [
    "Managed attendee reception and registration, ensuring a smooth and organized event experience.",
    "Handled on-site logistics coordination, including venue setup and participant flow.",
    "Supported event operations to ensure timely sessions and efficient crowd management."
  ]
    }
  ];

  const certifications = [
  "Batch Valedictorian, Coventry University (GPA: 4.0/4.0)",
  "IELTS Academic Overall Band Score: 8.0",
  "Top 9% Worldwide, IEEEXtreme Programming Competition 2024",
  "High School Batch Valedictorian, 8 A*s in O-Levels",
];

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: certRef, isVisible: certVisible } = useScrollAnimation();

  return (
    <section id="extracurriculars" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={headerRef} className={headerVisible ? 'fade-in-down' : 'opacity-0'}>
            <h2 className="text-4xl font-bold text-slate-800 mb-4 text-center">Extracurriculars & Leadership</h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              Active involvement in student organizations, competitions, and leadership roles.
            </p>
          </div>

          <div className="space-y-6 mb-12">
            {activities.map((activity, index) => (
              <ActivityCard key={index} activity={activity} index={index} />
            ))}
          </div>

          <div ref={certRef} className={`bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg p-8 hover-lift transition-all duration-300 ${certVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2 group">
              <Award size={28} className="text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              <span className="group-hover:text-blue-600 transition-colors duration-300">Achievements & Certifications</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-start stagger-child" style={{ animationDelay: certVisible ? `${index * 0.05}s` : '0s' }}>
                  <span className="text-blue-600 mr-2">✓</span>
                  <span className="text-slate-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ActivityCard({ activity, index }: { activity: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`bg-slate-50 rounded-lg p-6 border-l-4 border-blue-600 hover:shadow-md transition-all duration-300 hover-lift ${
        isVisible ? 'fade-in-left' : 'opacity-0'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 0.1}s` : '0s' }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 group">
            <Users size={20} className="text-blue-600 group-hover:scale-110 transition-transform duration-300" />
            <span className="group-hover:text-blue-600 transition-colors duration-300">
              {activity.organization}
            </span>
          </h3>
          <p className="text-blue-600 font-semibold mt-1 hover:text-blue-700 transition-colors duration-300">{activity.role}</p>
        </div>
        <div className="flex items-center gap-2 text-slate-600 mt-2 md:mt-0 hover:text-slate-800 transition-colors duration-300">
          <Calendar size={16} />
          <span className="text-sm">{activity.timeframe}</span>
        </div>
      </div>
      <ul className="space-y-2">
        {activity.achievements.map((achievement, achIndex) => (
          <li key={achIndex} className="flex items-start text-slate-700 hover:text-slate-900 transition-colors duration-300 group">
            <span className="text-blue-600 mr-2 group-hover:scale-125 transition-transform duration-300 inline-block">•</span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
