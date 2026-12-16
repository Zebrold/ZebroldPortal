// What candidates tell us about their studies and work, shared by the Careers sign-up, My Profile and HR's views.
// Stored in profiles.candidate_profile. `college` and `course` are the one-line summaries older screens show.

export const NOT_LISTED = 'My college or university is not listed';

// Colleges and universities candidates most often come from, grouped by where they are. The "(any)" entries ask
// for the college's name as well.
export const colleges = [
  {
    group: 'Telangana',
    items: [
      'Osmania University',
      'JNTU Hyderabad (Jawaharlal Nehru Technological University)',
      'IIT Hyderabad',
      'NIT Warangal',
      'IIIT Hyderabad',
      'University of Hyderabad',
      'BITS Pilani, Hyderabad Campus',
      'Mahindra University',
      'Kakatiya University',
      'Anurag University',
      'CBIT (Chaitanya Bharathi Institute of Technology)',
      'Vasavi College of Engineering',
      'VNR Vignana Jyothi Institute of Engineering and Technology',
      'GRIET (Gokaraju Rangaraju Institute of Engineering and Technology)',
      'CVR College of Engineering',
      'MGIT (Mahatma Gandhi Institute of Technology)',
      'Sreenidhi Institute of Science and Technology',
    ],
  },
  {
    group: 'Andhra Pradesh',
    items: [
      'Andhra University, Visakhapatnam',
      'JNTU Kakinada',
      'JNTU Anantapur',
      'Sri Venkateswara University, Tirupati',
      'IIT Tirupati',
      'NIT Andhra Pradesh',
      'IIIT Sri City',
      'RGUKT (Rajiv Gandhi University of Knowledge Technologies)',
      'GITAM, Visakhapatnam',
      'KL University (Koneru Lakshmaiah Education Foundation)',
      'VIT-AP University',
      'SRM University-AP',
      'Acharya Nagarjuna University',
    ],
  },
  {
    group: 'Karnataka',
    items: [
      'IISc Bengaluru',
      'NIT Karnataka, Surathkal',
      'IIIT Bangalore',
      'Visvesvaraya Technological University (VTU)',
      'RV College of Engineering',
      'BMS College of Engineering',
      'PES University',
      'MS Ramaiah Institute of Technology',
      'Manipal Institute of Technology',
      'Bangalore University',
    ],
  },
  {
    group: 'Tamil Nadu',
    items: [
      'IIT Madras',
      'NIT Tiruchirappalli',
      'Anna University',
      'PSG College of Technology',
      'VIT Vellore',
      'SRM Institute of Science and Technology',
      'Amrita Vishwa Vidyapeetham',
      'SASTRA University',
    ],
  },
  {
    group: 'Other IITs, NITs and universities in India',
    items: [
      'IIT Bombay',
      'IIT Delhi',
      'IIT Kharagpur',
      'IIT Kanpur',
      'IIT Roorkee',
      'IIT Guwahati',
      'IIT (BHU) Varanasi',
      'IIT (ISM) Dhanbad',
      'NIT Rourkela',
      'NIT Calicut',
      'BITS Pilani',
      'BITS Pilani, Goa Campus',
      'Delhi Technological University',
      'Jadavpur University',
      'COEP Technological University, Pune',
      'VJTI Mumbai',
      'Thapar Institute of Engineering and Technology',
    ],
  },
  {
    group: 'Germany',
    items: [
      'University of Kassel',
      'Goethe University Frankfurt',
      'Frankfurt University of Applied Sciences',
      'TU Darmstadt',
      'Darmstadt University of Applied Sciences',
      'RWTH Aachen University',
      'Karlsruhe Institute of Technology (KIT)',
      'Technical University of Munich (TUM)',
      'TU Berlin',
      'TU Dresden',
      'University of Stuttgart',
    ],
  },
  {
    group: 'Polytechnic and ITI',
    items: ['Government polytechnic (any)', 'Private polytechnic (any)', 'Government ITI (any)', 'Private ITI (any)'],
  },
];

/** Whether the chosen entry needs the college's own name typed in. */
export const needsCollegeName = (college) => !college || college === NOT_LISTED || college.endsWith('(any)');

export const degrees = [
  'B.Tech / B.E. / B.Eng.',
  'M.Tech / M.E. / M.Eng.',
  'Diploma (Polytechnic)',
  'ITI certificate',
  'B.Sc',
  'M.Sc',
  'BCA',
  'MCA',
  'BBA',
  'MBA',
  'B.Com',
  'M.Com',
  'Ph.D.',
  'Other',
];

export const branches = [
  {
    group: 'Engineering',
    items: [
      'Mechanical',
      'Electrical and Electronics (EEE)',
      'Electronics and Communication (ECE)',
      'Electronics and Instrumentation',
      'Computer Science',
      'Information Technology',
      'Artificial Intelligence and Data Science',
      'Civil',
      'Mechatronics',
      'Automobile',
      'Production / Industrial',
      'Metallurgy and Materials',
      'Aerospace / Aeronautical',
      'Chemical',
    ],
  },
  { group: 'ITI trades', items: ['Fitter', 'Welder', 'Electrician', 'Machinist / Turner', 'Electronics Mechanic'] },
  { group: 'Management and commerce', items: ['Finance and Accounting', 'Human Resources', 'Operations and Supply Chain', 'Marketing'] },
  { group: 'Science', items: ['Physics', 'Mathematics', 'Chemistry'] },
  { group: 'Other', items: ['Other'] },
];

export const experiences = ['Under 1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'];
export const noticePeriods = ['Can join now', '15 days', '30 days', '60 days', '90 days'];

/** Graduation years to offer: students finish in the next four years, fresh graduates in the last five. */
export function graduationYears(who, today = new Date()) {
  const year = today.getFullYear();
  return who === 'Fresher' ? [year - 4, year - 3, year - 2, year - 1, year].map(String) : [1, 2, 3, 4].map((n) => String(year + n));
}

export const isStudentLike = (who) => who === 'Student' || who === 'Fresher';

/** Adds the one-line `college` and `course` fields from the detailed ones. */
export function withSummary(profile) {
  const p = { ...profile };
  const place = needsCollegeName(p.university) ? '' : p.university || '';
  const name = (p.collegeName || '').trim();
  p.college = name && place ? `${name} (${place})` : name || place || p.college || '';
  p.course = [p.degree, p.branch].filter(Boolean).join(' · ') || p.course || '';
  return p;
}

/** "Student · CBIT (Osmania University) · B.Tech · Mechanical · graduating 2027 · 8.4 CGPA", for HR. */
export function profileSummary(profile = {}) {
  return [
    profile.who === 'Fresher' ? 'Fresh graduate' : profile.who === 'Experienced' ? 'Working professional' : profile.who,
    profile.college,
    profile.course,
    profile.year && (profile.who === 'Fresher' ? `graduated ${profile.year}` : `graduating ${profile.year}`),
    profile.cgpa,
    profile.experience && `${profile.experience} experience`,
    profile.company,
    profile.role,
    profile.notice && `notice: ${profile.notice}`,
    profile.city,
  ]
    .filter(Boolean)
    .join(' · ');
}
