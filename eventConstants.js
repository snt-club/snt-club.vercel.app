// EVENT STATUS = upcoming, ongoing, past
// EVENT REG STATUS = live, closed
/**
 * @typedef {Object} EventDetails
 * @property {string} eventName
 * @property {string} eventDesc
 * @property {*} eventImg
 * @property {string} eventRegLink
 * @property {string} registrationDeadline - Registration closes at this time. Can be changed independently to extend/shorten registration.
 * @property {string} startDateTime - Actual event start. Reminder system uses this timestamp. Attendance also opens at this time.
 * @property {string} endDateTime - Event is considered "past" after this timestamp.
 * @property {string} attendanceDeadline - Attendance remains open after the event ends and closes at this timestamp.
 * @property {string} eventDate
 * @property {string} eventTime
 * @property {string} eventVenue
 */


import { flutterworkshop_img, code_img , c_bootcamp_img, windows_img , s, aarambh_img, astrohunt_img } from '@/assets/index';

/** @type {EventDetails[]} */
const eventDetails = [
  // {
  //   eventName: 'CodeFormers',
  //   eventDesc: 'Join us for Codeformers, a thrilling monthly coding series that transforms the C programming skills, evolve and claim interesting victory taglines every month!',
  //   eventImg: windows_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/codeformers',
  //   eventRegStatus: 'closed',
  // },

  // {
  //   eventName: 'RoadMap to Web-Development',
  //   eventDesc:
  //   'It is an interactive session designed to guide students through the essential skills, tools, and paths in modern web development.',
  //   eventImg: flutterworkshop_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/techtalkwithalumni',
  //   eventRegStatus: 'closed',
  //   startDateTime: '',
  //   eventDate: '',
  //   eventTime: '',
  //   eventVenue: '',
  // },
  // {
  //   eventName: 'CSS Battle',
  //   eventDesc:
  //   'CSS Battle is a fun and beginner-friendly challenge where participants recreate simple designs using CSS and learn by doing.',
  //   eventImg: windows_img,
  //   eventStatus: 'upcoming',
  //   eventRegLink: '/events/CSSbattle',
  //   eventRegStatus: 'closed',
  // },
  // {
  //   eventName: 'Git And Github Session',
  //   eventDesc: 'Want to code smarter and work together like a pro? Jump into our Git & GitHub session and get hands-on!"',
  //   eventImg: c_bootcamp_img,
  //   eventStatus: 'upcoming',
  //   eventRegLink: '/events/',
  //   eventRegStatus: 'closed',
  // },
  // {
  //   eventName: 'Astrohunt',
  //   eventDesc: 'A thrilling cosmic hunt inspired by astronomy, blending science, strategy, and teamwork to uncover hidden treasures.',
  //   eventImg: astrohunt_img,
  //   eventStatus: 'past',
  //   eventRegLink: 'https://pravah.skit.ac.in/skit-pravah-2026-events/Technical/677e938d178f0fae20e88f33',
  //   eventRegStatus: 'closed',
  // },
  // {
  //   eventName: 'CODE-A-THON',
  //   eventDesc: 'A Web 2.0 based web development competition helps you to learn mordern web development skills.',
  //   eventImg: code_img,
  //   eventStatus: 'upcoming',
  //   eventRegLink: '/events/',
  //   eventRegStatus: 'closed',
  // },
  // {
  //   eventName: 'Tech Talk ',
  //   eventDesc: 'Chart your future with insider tips at Tech Talk  - where experience meets inspiration!',
  //   eventImg: s,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/techtalkwithalumni',
  //   eventRegStatus: 'closed',
  // },
 

  // {
  //   eventName: 'Developer Month',
  //   eventDesc: 'The Science and Technology Club presents a month packed with learning, coding, and innovation! 💻🔥',
  //   eventImg: flutterworkshop_img,
  //   eventStatus: 'ongoing',
  //   eventRegLink: '/events/devmonth',
  //   eventRegStatus: 'live',
  // },
  // {
  //   eventName: 'C Bootcamp',
  //   eventDesc: 'Join the C Bootcamp to master C programming through flexible hybrid classes, hands-on tasks, and real-time support.',
  //   eventImg: c_bootcamp_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/cbootcamp24',
  //   eventRegStatus: 'closed',
  // },

  
  {
    eventName: 'CODE WITH S&T 5.0',
    eventDesc: 'Science and Technology Club is back with next chapter of Code With S&T - this time bigger and better!',
    eventImg: code_img,
    eventRegLink: '/events/a1sk5sn7',
    registrationDeadline: '2026-09-20T16:00:00+05:30',
    startDateTime: '2026-09-20T16:00:00+05:30',
    endDateTime: '2026-09-20T17:00:00+05:30',
    attendanceDeadline: '',
    eventDate: 'September 20, 2026',
    eventTime: '4:00 PM - 5:00 PM',
    eventVenue: 'Online Mode',
  },

  {
    eventName: 'Ask S&T',
    eventDesc: 'Join us for ASK S&T, an interactive session where 1st-year students / (freshers) can get all their technical and non-technical questions answered by our expert club members!',
    eventImg: c_bootcamp_img,
    eventRegLink: '/events/p7x2k9nt',
    registrationDeadline: '2026-10-10T14:00:00+05:30',
    startDateTime: '2026-10-10T14:00:00+05:30',
    endDateTime: '2026-10-10T15:00:00+05:30',
    attendanceDeadline: '2026-10-10T15:00:00+05:30',
    eventDate: 'October 10, 2026',
    eventTime: '2 PM - 3 PM',
    eventVenue: '4F-L4, Civil Block',
  },

  {
    eventName: '🚀 CAMPUS TO CORPORATE — Decode Your Career!',
    eventDesc: 'The Science & Technology Club, SKIT, is organizing Campus to Corporate, an engaging career-readiness session designed to help B.Tech students prepare for internships and placements.',
    eventImg: c_bootcamp_img,
    eventRegLink: '/events/d6c0d6ca',
    registrationDeadline: '2026-10-28T14:00:00+05:30',
    startDateTime: '2026-10-28T14:00:00+05:30',
    endDateTime: '2026-10-28T15:00:00+05:30',
    attendanceDeadline: '2026-10-28T15:00:00+05:30',
    eventDate: 'October 28, 2026',
    eventTime: '2 PM - 3 PM',
    eventVenue: '4F-L4, Civil Block',
  },
  {
    eventName: 'C Bootcamp',
    eventDesc: 'Join the C Bootcamp to master C programming through flexible hybrid classes, hands-on tasks, and real-time support.',
    eventImg: c_bootcamp_img,
    eventRegLink: '/events/c5bt3kp8',
    registrationDeadline: '2026-09-20T23:59:00+05:30',
    startDateTime: '2026-09-16T13:30:00+05:30',
    endDateTime: '2026-10-17T15:30:00+05:30',
    attendanceDeadline: '2026-09-16T15:30:00+05:30',
    eventDate: 'Every Wednesday & Saturday',
    eventTime: '2 PM - 3 PM (Wed) & 6 PM - 7 PM (Sat)',
    eventVenue: 'Offline on Wednesdays & Online on Saturdays',
  },
  {
    eventName: 'Aarambh 2026',
    eventDesc: "Join us at AARAMBH for an exciting session where we'll welcome freshers and introduce them to the Science and Technology Club, showcasing innovation, insights, and opportunities!",
    eventImg: flutterworkshop_img,
    eventRegLink: '/events/Aarambh2026',
    registrationDeadline: '',
    startDateTime: '2026-09-01T13:30:00+05:30',
    endDateTime: '2026-09-01T15:00:00+05:30',
    attendanceDeadline: '',
    eventDate: 'September 1, 2026',
    eventTime: '1:30 PM - 3:00 PM',
    eventVenue: 'JC Bose Seminar Hall, Civil Block',
  }
  // {
  //   eventName: 'Design Workshop',
  //   eventDesc: 'The Science & Technology Club presents a hands-on Design Workshop to explore creativity and innovation.',
  //   eventImg: c_bootcamp_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/DesignwithS&T',
  //   eventRegStatus: 'closed',
  //   startDateTime: '',
  //   endDateTime: '',
  //   eventDate: '',
  //   eventTime: '',
  //   eventVenue: '',
  // },
 
  // {
  //   eventName: 'Tech Talk With Alumni',
  //   eventDesc: 'Tech talk with alumni Join us for an Expert talk session, connecting students with industry pioneers for insightful tech guidance!',
  //   eventImg: windows_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/techTalkWithAlumni',
  //   eventRegStatus: 'closed',
  // },

  // {
  //   eventName: 'Clash of Coders - Pravah Event',
  //   eventDesc:'Science and Technology Club is organising a Clash of Coders. Event will be live at SKIT during Pravah 2024.',
  //   eventImg: flutterworkshop_img,
  //   eventStatus: 'past',
  //   eventRegLink: 'https://pravah.skit.ac.in/events/tech/',
  //   eventRegStatus: 'closed',
  // },
  // {
  //   eventName: 'Introductory session on DSA',
  //   eventDesc: 'Science and Technology Club is organising Introductory session on DSA',
  //   eventImg: windows_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/dsa-session',
  //   eventRegStatus: 'closed',
  // },

  // {
  //   eventName: 'Flutter Workshop',
  //   eventDesc:
  //     'Science and Technology Club is organising a Flutter Workshop for all those App Development Enthusiasts out there.',
  //   eventImg: flutterworkshop_img,
  //   eventStatus: 'past',
  //   eventRegLink: ' +',
  //   eventRegStatus: 'closed',
  // },

  // {
  //   eventName: 'C++ Workshop',
  //   eventDesc:
  //     'Science and Technology Club is organising a C++ Workshop for the students where you will be taught the concepts of C++ Programming.',
  //   eventImg: c_bootcamp_img,
  //   eventStatus: 'past',
  //   eventRegLink: '/events/cbootcamp23',
  //   eventRegStatus: 'closed',
  // },
];

export { eventDetails };
