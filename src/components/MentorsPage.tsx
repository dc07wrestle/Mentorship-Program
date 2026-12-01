import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
  Target,
} from 'lucide-react';
import AvailabilityModal from './AvailabilityModal';

interface MentorProfile {
  id: string;
  name: string;
  firstName: string;
  image: string;
  hometownLine: string;
  schoolLine: string;
  gpa: string;
  storyTitle: string;
  story: string;
  achievements: string[];
  focusAreas: string[];
}

const MENTOR_PROFILES: MentorProfile[] = [
  {
    id: 'deven',
    name: 'Deven Casey',
    firstName: 'Deven',
    image: 'https://pennathletics.com/images/2025/9/2/DevenCasey.jpg',
    hometownLine: 'Elmhurst, Illinois · Izzy Style Wrestling Club',
    schoolLine: 'University of Pennsylvania · Economics Major',
    gpa: '3.8 GPA',
    storyTitle: 'Where I Come From',
    story:
      'I grew up in Elmhurst, Illinois and wrestled at Izzy Style Wrestling Club. I started high school at Aurora Christian before transferring to IC Catholic Prep going into my junior year. Switching schools halfway through high school, traveling most weekends, and keeping my grades up taught me how much it helps to have an older teammate in your corner who has already been through it.',
    achievements: [
      'Aurora Christian & IC Catholic Prep Alumni',
      '2x Illinois State Champion',
      'Fargo All-American',
      'U23 All-American',
      'Interned coaching youth athletes',
    ],
    focusAreas: [
      'Youth & middle school stance, movement, and scrambling',
      'Breaking down match film to clean up repeat mistakes',
      'Planning homework and study blocks around travel tournaments',
    ],
  },
  {
    id: 'davis',
    name: 'Davis Motyka',
    firstName: 'Davis',
    image: 'https://pennathletics.com/images/2025/9/2/DavisMotyka.jpg',
    hometownLine: 'Wyoming Seminary, Pennsylvania Alumni',
    schoolLine: 'University of Pennsylvania · Economics Major',
    gpa: '3.7 GPA',
    storyTitle: 'Where I Come From',
    story:
      'Coming up through Wyoming Seminary in Pennsylvania put me in one of the toughest high school rooms in the country every single day. Competing at Ironman, making a World Team, and qualifying for the NCAA Championships while keeping a 3.7 GPA in Economics showed me that the same habits that win big matches also keep you sharp in class.',
    achievements: [
      'Wyoming Seminary, PA Alumni',
      'NCAA Qualifier',
      'World Team Member',
      'Ironman Champion',
      'NWCA Scholar All-American',
    ],
    focusAreas: [
      'Getting ready for tough state and national brackets',
      'Staying calm, hand-fighting, and sticking to your game plan',
      'Balancing daily college-level training with tough school classes',
    ],
  },
];

const STANDARDS = [
  {
    icon: ShieldCheck,
    title: 'SafeSport Certified',
    description:
      'Both of us are SafeSport certified and background-checked so families know every call is safe and professional.',
  },
  {
    icon: GraduationCap,
    title: '3.7+ GPA Standard',
    description:
      'We are Economics majors at Penn proving every day that you can chase big wrestling goals without letting grades slip.',
  },
  {
    icon: Target,
    title: 'Teammate Mindset',
    description:
      'Kids listen differently when advice comes from an active college wrestler living the same grind right now.',
  },
  {
    icon: BookOpen,
    title: 'Parents Welcome',
    description:
      'Parents are always welcome to hop on a call, ask questions about recruiting or schedules, and send film ahead of time.',
  },
];

export default function MentorsPage() {
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        {/* Editorial Hero Section */}
        <section className="relative overflow-hidden bg-brand-blue text-white pt-32 pb-20 lg:pt-40 lg:pb-28">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
            <div className="absolute right-0 top-0 w-96 h-96 bg-brand-red/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 mb-5"
                >
                  <span className="w-8 h-0.5 bg-red-400" aria-hidden="true" />
                  <span className="text-red-300 font-bold text-xs sm:text-sm uppercase tracking-[0.22em]">
                    Our Story
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="text-4xl sm:text-5xl lg:text-7xl font-extrabold font-heading tracking-tight uppercase mb-6 leading-[1.02] [text-wrap:balance]"
                >
                  Built By <span className="text-red-400">Wrestlers.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-lg md:text-xl text-blue-100 max-w-2xl leading-relaxed mb-10"
                >
                  Athlete-run and student-first. We started Mat Mentors to be the older teammates in younger wrestlers&apos; corners, helping K-12 kids get better on the mat, in school, and in life.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
                >
                  <Link
                    to="/#book-now"
                    className="px-8 py-4 bg-brand-red hover:bg-red-800 text-white rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-950/40"
                  >
                    <span>Book 1-on-1 Mentorship</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsAvailabilityOpen(true)}
                    className="px-7 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-lg transition-all border border-white/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-5 h-5 text-red-400" />
                    <span>Check Availability</span>
                  </button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-4"
              >
                <div className="lg:w-[88%] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl aspect-[4/3] relative group">
                  <img
                    src="/assets/aistudio/IMG_7504_7a2eab91.jpeg"
                    alt="Deven Casey side profile matside before competing"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-white">
                      Deven Casey
                    </p>
                  </div>
                </div>

                <div className="lg:w-[88%] lg:ml-auto rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl aspect-[4/3] relative group">
                  <img
                    src="/assets/aistudio/IMG_7505_572ac0ef.jpeg"
                    alt="Davis Motyka side profile in headgear matside"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-white">
                      Davis Motyka
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why We Started Mat Mentors */}
        <section className="py-20 lg:py-24 bg-white border-b border-gray-200">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-0.5 bg-brand-red" aria-hidden="true" />
                  <span className="text-brand-red font-bold text-xs uppercase tracking-[0.2em]">
                    Why We Started This Business
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue font-heading uppercase tracking-tight mb-6 leading-[1.08]">
                  Give Back to the Sport That Raised Us.
                </h2>

                <div className="space-y-4 text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                  <p>
                    Wrestling shaped who we are long before college. Growing up in youth clubs and high school practice rooms, coaches teach plenty of moves, but it is tough to find someone close to your age who can show you how to bounce back from hard losses, keep up with schoolwork on tournament weekends, and stay steady all season.
                  </p>
                  <p>
                    We started Mat Mentors to pass down what we learned coming up through the ranks. Every call is about giving a younger wrestler an older teammate they actually trust, someone still competing in college right now who remembers what middle school, high school, and chasing college wrestling feel like.
                  </p>
                </div>

                <blockquote className="pl-5 border-l-4 border-brand-blue text-gray-900 font-bold text-lg leading-snug">
                  &ldquo;We are wrestlers and students first. That keeps our mentorship personal, honest, and directly connected to the mat.&rdquo;
                </blockquote>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-5"
              >
                <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-brand-blue aspect-[3/4] max-w-md mx-auto">
                  <img
                    src="/assets/aistudio/1B39FAB5-2D69-4A1F-AB72-3BD28A40B4E4_1_105_c_7ecacbb0.jpeg"
                    alt="Mat Mentors inside the Larry Lauchle Wrestling Room at Penn"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Where We Come From & Full Mentor Profiles */}
        <section className="py-20 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-6 h-0.5 bg-brand-red" aria-hidden="true" />
                <span className="text-brand-red font-bold text-xs uppercase tracking-[0.2em]">
                  Athlete-Run &middot; Where We Come From
                </span>
                <span className="w-6 h-0.5 bg-brand-red" aria-hidden="true" />
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-blue font-heading uppercase tracking-tight mb-4">
                Meet Your Mentors
              </h2>
              <p className="text-lg text-gray-600">
                Where we grew up, the rooms that shaped us, and how we work with your wrestler on every call.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
              {MENTOR_PROFILES.map((mentor, index) => (
                <motion.article
                  key={mentor.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="relative h-[400px] bg-brand-blue/10 overflow-hidden">
                    <img
                      src={mentor.image}
                      alt={mentor.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-8 md:p-10 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-3xl font-extrabold text-brand-blue font-heading uppercase tracking-tight">
                        {mentor.name}
                      </h3>
                      <span className="text-sm font-bold text-brand-red">
                        {mentor.gpa}
                      </span>
                    </div>

                    <p className="text-gray-800 font-semibold text-sm md:text-base mb-1.5">
                      {mentor.schoolLine}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-1.5 mb-6">
                      <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                      <span>{mentor.hometownLine}</span>
                    </p>

                    {/* Personal Story */}
                    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 mb-7">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-brand-blue mb-2">
                        {mentor.storyTitle}
                      </p>
                      <p className="text-gray-700 text-sm md:text-[15px] leading-relaxed">
                        {mentor.story}
                      </p>
                    </div>

                    {/* Credentials & Mentorship Focus */}
                    <div className="grid sm:grid-cols-2 gap-6 mb-8 pt-6 border-t border-gray-200">
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-3 flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-brand-red" />
                          Credentials
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {mentor.achievements.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0 mt-2" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-3 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-brand-red" />
                          Mentorship Focus
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-700">
                          {mentor.focusAreas.map((focus) => (
                            <li key={focus} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2" />
                              <span>{focus}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link
                        to="/#book-now"
                        className="w-full py-3.5 px-6 bg-brand-blue hover:bg-blue-900 text-white rounded-xl font-bold text-center transition-all shadow-md flex items-center justify-center gap-2"
                      >
                        <span>Book Sessions with {mentor.firstName}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Mentorship Standards & Safety */}
        <section className="py-20 bg-white border-t border-gray-200">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-4">
                How We Keep Calls Practical and Safe
              </h2>
              <p className="text-lg text-gray-600">
                Every session is straightforward so parents feel good about the process and wrestlers leave knowing what to work on next.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-brand-blue mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-14 max-w-4xl mx-auto bg-brand-blue text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  Want to see everything included in each session?
                </h3>
                <p className="text-blue-100 text-sm md:text-base">
                  Explore our full Comprehensive Growth breakdown covering film study, mindset, and academics.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                <Link
                  to="/comprehensive-growth"
                  className="px-6 py-3 bg-white text-brand-blue hover:bg-gray-100 rounded-xl font-bold text-center transition-all"
                >
                  Comprehensive Growth
                </Link>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=matmentorspenn@gmail.com&su=Mentor%20Request%20-%20Mat%20Mentors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-semibold text-center transition-all flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Request a Mentor</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <AvailabilityModal
        isOpen={isAvailabilityOpen}
        onClose={() => setIsAvailabilityOpen(false)}
      />
    </>
  );
}
