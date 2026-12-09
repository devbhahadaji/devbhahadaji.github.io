const skill = (name, level, years, projects) => ({ name, level, years, projects })

export const skills = [
  {
    category: 'Frontend',
    items: [
      skill('React', 92, '4+ years', ['Eparhawk', 'Hire And Fyre']),
      skill('TypeScript', 82, '3 years', ['Hire And Fyre', 'Portfolio']),
      skill('JavaScript', 94, '6+ years', ['PartPal', 'Rent-a-Lounge']),
      skill('Vue', 72, '2 years', ['Client dashboards']),
      skill('Tailwind CSS', 88, '4 years', ['Eparhawk', 'Hire And Fyre']),
      skill('R3F / Three.js', 74, '2 years', ['Interactive portfolio']),
    ],
  },
  {
    category: 'Backend',
    items: [
      skill('Laravel', 94, '5+ years', ['LMS', 'Enterprise ERP']),
      skill('Node.js', 90, '5 years', ['PartPal', 'Eparhawk']),
      skill('PHP', 92, '6+ years', ['Rent-a-Lounge', 'ERP']),
      skill('REST APIs', 94, '5+ years', ['Veda Chaksu', 'HDVowendo', 'ASCOMS Atishri', 'Deal Panda', '4myi']),
      skill('Python', 68, '2 years', ['Automation tools']),
      skill('Socket.io', 76, '3 years', ['Realtime dashboards']),
    ],
  },
  {
    category: 'Mobile',
    items: [
      skill('Flutter', 91, '4 years', ['Veda Chaksu', 'HDVowendo', 'ASCOMS Atishri', 'Deal Panda', '4myi']),
      skill('Dart', 89, '4 years', ['ALTPORT', 'Tractor Service']),
      skill('Push notifications', 80, '3 years', ['HDVowendo', 'Veda Chaksu']),
      skill('Offline sync', 78, '3 years', ['Field-service apps']),
      skill('QR workflows', 86, '3 years', ['PartPal', 'HDVowendo']),
    ],
  },
  {
    category: 'Cloud / DB',
    items: [
      skill('MySQL', 93, '6+ years', ['LMS', 'Enterprise ERP']),
      skill('MongoDB', 84, '4 years', ['PartPal', 'Realtime APIs']),
      skill('AWS Lambda', 82, '3 years', ['Eparhawk']),
      skill('Docker', 78, '3 years', ['Deployment pipelines']),
      skill('Redis', 75, '3 years', ['Queues', 'Caching']),
      skill('Firebase', 80, '4 years', ['4myi', 'Mobile products']),
    ],
  },
]
