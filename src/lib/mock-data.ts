import { Faculty, Department, Filiere, Level, Student, University} from '@/types';

export const faculties: Faculty[] = [
  { id: '1', name: 'Faculté des Sciences', code: 'FS', description: 'Sciences naturelles et appliquées' },
  { id: '2', name: "Faculté de Science de l'Education", code: 'FSE', description: 'Sciences de l\'éducation' },
  { id: '3', name: 'Faculté des Arts, Lettres et Sciences Humaines', code: 'FALSH', description: 'Lettres et Sciences Humaines' },
  { id: '4', name: 'Facultés des Sciences de l\'Economie et de Gestion ', code: 'FSEG', description: 'Sciences économiques' },
  { id: '5', name: 'Faculté des Sciences Juridiques et Politiques', code: 'FSJP', description: 'Études juridiques' },
];

export const departments: Department[] = [
  { id: '1', name: 'Informatique', code: 'INFO', facultyId: '1', description: '' },
  { id: '2', name: 'Mathématiques', code: 'MATH', facultyId: '1', description: 'Mathématique pure et appliquée' },
  { id: '3', name: 'Physique', code: 'PHY', facultyId: '1', description: 'Sciences physiques' },
  { id: '4', name: 'Chimie', code: 'CHM', facultyId: '1', description: 'Sciences chimiques' },
  { id: '5', name: 'Biologies', code: 'BIO', facultyId: '1', description: 'Sciences biologiques' },
  { id: '6', name: 'Biochimie', code: 'BCH', facultyId: '1', description: 'Sciences biochimies' },
  { id: '7', name: 'Géologie', code: 'GC', facultyId: '1', description: 'Génie structurel et environnemental' },
  { id: '8', name: 'Didactique et Pedagogie', code: 'DP', facultyId: '2', description: 'Didactique et pédagogie' },
  { id: '9', name: 'Science de l\'Education', code: 'SE', facultyId: '2', description: 'Science de l\'éducation' },
  { id: '10', name: 'Histoire', code: 'HIST', facultyId: '3', description: 'Études historiques' },
  { id: '11', name: 'Géographie', code: 'GEOG', facultyId: '3', description: 'Études géographiques' },
  { id: '12', name: 'Sociologie', code: 'SOC', facultyId: '3', description: 'Études sociologiques' },
  { id: '13', name: 'Anthropologie', code: 'ANTH', facultyId: '3', description: 'Études anthropologiques' },
  { id: '14', name: 'Psychologie', code: 'PSY', facultyId: '3', description: 'Études psychologiques' },
  { id: '15', name: 'Français', code: 'FR', facultyId: '3', description: 'Études en langue française' },
  { id: '16', name: 'Communication et Journalisme', code: 'COMM', facultyId: '3', description: 'Études en communication' },
  { id: '17', name: 'Arts et Archéologie', code: 'ART', facultyId: '3', description: 'Études en arts et archéologie' },
  { id: '18', name: 'Littérature Anglaise', code: 'LA', facultyId: '3', description: 'Langue et littérature anglaises' },
  { id: '19', name: 'Economie', code: 'ECON', facultyId: '4', description: 'Sciences économiques' },
  { id: '20', name: 'Gestion', code: 'GEST', facultyId: '4', description: 'Sciences de gestion' },
  { id: '21', name: 'Finance', code: 'FIN', facultyId: '4', description: 'Sciences financières' },
  { id: '22', name: 'Comptabilité', code: 'COMP', facultyId: '4', description: 'Sciences comptables' },
  { id: '23', name: 'Droit Privé', code: 'DP', facultyId: '5', description: 'Droit civil et commercial' },
  { id: '24', name: 'Droit Public', code: 'DP', facultyId: '5', description: 'Droit civil et public' },
  { id: '25', name: 'Droit International', code: 'DI', facultyId: '5', description: 'Droit international' },
  { id: '26', name: 'Relations Internationales', code: 'RI', facultyId: '5', description: 'Relations internationales' },
  { id: '27', name: 'Science Politique', code: 'SP', facultyId: '5', description: 'Science politique' },
  { id: '28', name: 'Administration Publique', code: 'ADM', facultyId: '5', description: 'Administration publique' },
];

export const filieres: Filiere[] = [
  // Département 1 – Informatique
  { id: '1', name: 'Informatique Générale', code: 'INFOG', departmentId: '1' },
  { id: '2', name: 'Génie Logiciel', code: 'GL', departmentId: '1' },
  { id: '3', name: 'Réseaux et Sécurité', code: 'RS', departmentId: '1' },
  { id: '4', name: 'Intelligence Artificielle', code: 'IA', departmentId: '1' },
  { id: '5', name: 'Data Science', code: 'DS', departmentId: '1' },

  // Département 2 – Mathématiques
  { id: '6', name: 'Mathématiques Fondamentales', code: 'MF', departmentId: '2' },
  { id: '7', name: 'Mathématiques Appliquées', code: 'MA', departmentId: '2' },
  { id: '8', name: 'Statistiques et Probabilités', code: 'STAT', departmentId: '2' },

  // Département 3 – Physique
  { id: '9', name: 'Physique Fondamentale', code: 'PHF', departmentId: '3' },
  { id: '10', name: 'Physique Appliquée', code: 'PHA', departmentId: '3' },
  { id: '11', name: 'Physique des Matériaux', code: 'PHM', departmentId: '3' },
  { id: '12', name: 'Électronique', code: 'EL', departmentId: '3' },

  // Département 4 – Chimie
  { id: '13', name: 'Chimie Générale', code: 'CHG', departmentId: '4' },
  { id: '14', name: 'Chimie Organique', code: 'CHO', departmentId: '4' },
  { id: '15', name: 'Chimie Minérale', code: 'CHM', departmentId: '4' },
  { id: '16', name: 'Chimie Physique', code: 'CHP', departmentId: '4' },

  // Département 5 – Biologies
  { id: '17', name: 'Biologie Animale', code: 'BIOA', departmentId: '5' },
  { id: '18', name: 'Biologie Végétale', code: 'BIOV', departmentId: '5' },
  { id: '19', name: 'Biotechnologie', code: 'BT', departmentId: '5' },
  { id: '20', name: 'Microbiologie', code: 'MIC', departmentId: '5' },
  { id: '21', name: 'Physiologie', code: 'PHYS', departmentId: '5' },

  // Département 6 – Biochimie
  { id: '22', name: 'Biochimie Structurale', code: 'BCHS', departmentId: '6' },
  { id: '23', name: 'Biochimie Moléculaire', code: 'BCHM', departmentId: '6' },
  { id: '24', name: 'Biochimie Appliquée', code: 'BCHA', departmentId: '6' },

  // Département 7 – Géologie
  { id: '25', name: 'Géologie Générale', code: 'GEOG', departmentId: '7' },
  { id: '26', name: 'Géologie Minière', code: 'GEM', departmentId: '7' },
  { id: '27', name: 'Hydrogéologie', code: 'HYD', departmentId: '7' },
  { id: '28', name: 'Pétrologie et Géochimie', code: 'PET', departmentId: '7' },

  // Département 8 – Didactique et Pédagogie
  { id: '29', name: 'Didactique Générale', code: 'DID', departmentId: '8' },
  { id: '30', name: 'Pédagogie Appliquée', code: 'PEDA', departmentId: '8' },

  // Département 9 – Sciences de l'Éducation
  { id: '31', name: 'Sciences de l’Éducation Générale', code: 'SEG', departmentId: '9' },
  { id: '32', name: 'Psychopédagogie', code: 'PSP', departmentId: '9' },
  { id: '33', name: 'Orientation Scolaire', code: 'OS', departmentId: '9' },

  // Département 10 – Histoire
  { id: '34', name: 'Histoire Générale', code: 'HG', departmentId: '10' },
  { id: '35', name: 'Histoire Politique', code: 'HP', departmentId: '10' },
  { id: '36', name: 'Histoire des Civilisations', code: 'HCIV', departmentId: '10' },

  // Département 11 – Géographie
  { id: '37', name: 'Géographie Physique', code: 'GP', departmentId: '11' },
  { id: '38', name: 'Géographie Humaine', code: 'GH', departmentId: '11' },
  { id: '39', name: 'Géomatique et SIG', code: 'SIG', departmentId: '11' },

  // Département 12 – Sociologie
  { id: '40', name: 'Sociologie Générale', code: 'SOCG', departmentId: '12' },
  { id: '41', name: 'Sociologie du Développement', code: 'SOCDEV', departmentId: '12' },
  { id: '42', name: 'Sociologie du Travail', code: 'SOCT', departmentId: '12' },

  // Département 13 – Anthropologie
  { id: '43', name: 'Anthropologie Sociale', code: 'ASOC', departmentId: '13' },
  { id: '44', name: 'Anthropologie Culturelle', code: 'ACUL', departmentId: '13' },

  // Département 14 – Psychologie
  { id: '45', name: 'Psychologie Générale', code: 'PSYG', departmentId: '14' },
  { id: '46', name: 'Psychologie Clinique', code: 'PSYCL', departmentId: '14' },
  { id: '47', name: 'Psychologie du Développement', code: 'PSYDEV', departmentId: '14' },

  // Département 15 – Communication et Journalisme
  { id: '48', name: 'Communication Générale', code: 'COMG', departmentId: '15' },
  { id: '49', name: 'Journalisme', code: 'JOUR', departmentId: '15' },
  { id: '50', name: 'Communication Digitale', code: 'COMD', departmentId: '15' },
  { id: '51', name: 'Recherche Scientifique (Littérature française)', code: 'COMD', departmentId: '15' },


  // Département 16 – Arts et Archéologie
  { id: '52', name: 'Arts Plastiques', code: 'ARPL', departmentId: '16' },
  { id: '53', name: 'Archéologie', code: 'ARCH', departmentId: '16' },
  { id: '54', name: 'Histoire de l’Art', code: 'HART', departmentId: '16' },

  // Département 17 – Littérature Anglaise
  { id: '55', name: 'Littérature Anglaise', code: 'LITANG', departmentId: '17' },
  { id: '56', name: 'Civilisation Anglo-Saxonne', code: 'CAS', departmentId: '17' },

  // Département 18 – Économie
  { id: '56', name: 'Économie Générale', code: 'ECOG', departmentId: '18' },
  { id: '57', name: 'Économie Internationale', code: 'ECOINT', departmentId: '18' },
  { id: '58', name: 'Politiques Économiques', code: 'POLÉCO', departmentId: '18' },

  // Département 19 – Gestion
  { id: '59', name: 'Management', code: 'MAN', departmentId: '19' },
  { id: '60', name: 'Gestion des Ressources Humaines', code: 'GRH', departmentId: '19' },
  { id: '61', name: 'Management Stratégique', code: 'MS', departmentId: '19' },

  // Département 20 – Finance
  { id: '62', name: 'Finance d’Entreprise', code: 'FDE', departmentId: '20' },
  { id: '63', name: 'Finance Publique', code: 'FP', departmentId: '20' },
  { id: '64', name: 'Banque et Assurance', code: 'BA', departmentId: '20' },

  // Département 21 – Comptabilité
  { id: '65', name: 'Comptabilité Générale', code: 'CG', departmentId: '21' },
  { id: '66', name: 'Audit et Contrôle', code: 'AUD', departmentId: '21' },
  { id: '67', name: 'Contrôle de Gestion', code: 'CDG', departmentId: '21' },

  // Département 22 – Droit Privé
  { id: '68', name: 'Droit Civil', code: 'DCIV', departmentId: '22' },
  { id: '69', name: 'Droit des Affaires', code: 'DA', departmentId: '22' },
  { id: '70', name: 'Droit Pénal', code: 'DPEN', departmentId: '22' },

  // Département 23 – Droit Public
  { id: '71', name: 'Droit Administratif', code: 'DADM', departmentId: '23' },
  { id: '72', name: 'Droit Constitutionnel', code: 'DCONST', departmentId: '23' },
  { id: '73', name: 'Droit International Public', code: 'DIP', departmentId: '23' },

  // Département 24 – Droit International
  { id: '74', name: 'Droit International Privé', code: 'DIPR', departmentId: '24' },
  { id: '75', name: 'Droit International Humanitaire', code: 'DIH', departmentId: '24' },

  // Département 25 – Relations Internationales
  { id: '76', name: 'Relations Internationales', code: 'RI', departmentId: '25' },
  { id: '77', name: 'Diplomatie', code: 'DIPLO', departmentId: '25' },

  // Département 26 – Science Politique
  { id: '78', name: 'Science Politique', code: 'SP', departmentId: '26' },
  { id: '79', name: 'Politiques Publiques', code: 'PPUB', departmentId: '26' },

  // Département 27 – Administration Publique
  { id: '80', name: 'Administration Publique', code: 'ADM', departmentId: '27' },
  { id: '81', name: 'Gestion Publique', code: 'GPUB', departmentId: '27' }
];


export const levels: Level[] = [
  { id: '1', name: 'Licence 1', code: 'L1', order: 1 },
  { id: '2', name: 'Licence 2', code: 'L2', order: 2 },
  { id: '3', name: 'Licence 3', code: 'L3', order: 3 },
  { id: '4', name: 'Master 1', code: 'M1', order: 4 },
  { id: '5', name: 'Master 2', code: 'M2', order: 5 },
  { id: '6', name: 'Doctorat', code: 'PhD', order: 6 },
];

export const university: University[] = [
  { id: '1', name: 'Université de Yaoundé I' },
  { id: '2', name: 'Université de Douala' },
  { id: '3', name: 'Université de Buea' },
  { id: '4', name: 'Université de Dschang' },
  { id: '5', name: 'Université de Ngaoundéré' },
]

export const mockStudents: Student[] = [
  {
    id: '1',
    fullName: 'Mouoloum Valentine Dorisse',
    matricule: '21H688',
    email: 'valentinedorisse4@gmail.com',
    dateOfBirth: '1999-04-09',
    universityId: '1',
    facultyId: '3',
    departmentId: '15',
    filiereId: '51',
    level: 'M1',
    yearEntry: 2021,
    profileImage: '/public/image.jpeg',
    isVerified: true,
    isApproved: true,
    createdAt: '2022-09-01',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    fullName: 'Marie-Claire Nkomo',
    matricule: '21EE0045',
    email: 'mc.nkomo@university.edu',
    dateOfBirth: '1999-07-22',
    universityId: '1',
    facultyId: '1',
    departmentId: '5',
    filiereId: '8',
    level: 'M1',
    yearEntry: 2021,
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    isVerified: true,
    isApproved: true,
    createdAt: '2021-09-01',
    updatedAt: '2024-02-10',
  },
  {
    id: '3',
    fullName: 'Paul Essomba',
    matricule: '23DS0012',
    email: 'p.essomba@university.edu',
    dateOfBirth: '2001-11-08',
    universityId: '2',
    facultyId: '1',
    departmentId: '1',
    filiereId: '2',
    level: 'L2',
    yearEntry: 2023,
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    isVerified: true,
    isApproved: true,
    createdAt: '2023-09-01',
    updatedAt: '2024-01-20',
  },
  {
    id: '4',
    fullName: 'Sandrine Fotso',
    matricule: '20MED0089',
    email: 's.fotso@university.edu',
    dateOfBirth: '1998-04-30',
    universityId: '1',
    facultyId: '1',
    departmentId: '4',
    filiereId: '16',
    level: 'M2',
    yearEntry: 2020,
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    isVerified: true,
    isApproved: true,
    createdAt: '2020-09-01',
    updatedAt: '2024-02-05',
  },
  {
    id: '5',
    fullName: 'Emmanuel Tchinda',
    matricule: '22CE0033',
    email: 'e.tchinda@university.edu',
    dateOfBirth: '2000-09-12',
    universityId: '3',
    facultyId: '1',
    departmentId: '4',
    filiereId: '13',
    level: 'L3',
    yearEntry: 2022,
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    isVerified: true,
    isApproved: true,
    createdAt: '2022-09-01',
    updatedAt: '2024-01-25',
  },
  {
    id: '6',
    fullName: 'Carine Ngono',
    matricule: '23STAT0007',
    email: 'c.ngono@university.edu',
    dateOfBirth: '2002-01-18',
    universityId: '1',
    facultyId: '1',
    departmentId: '2',
    filiereId: '8',
    level: 'L1',
    yearEntry: 2023,
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    isVerified: true,
    isApproved: true,
    createdAt: '2023-09-01',
    updatedAt: '2024-02-01',
  },
];

export const getStudentsByFilter = (filters: {
  universityId?: string;
  facultyId?: string;
  departmentId?: string;
  filiereId?: string;
  level?: string;
  yearEntry?: number;
  query?: string;
}): (Student & { universityName?: string; university?: { id: string; name: string } })[] => {
  return mockStudents
    .filter(student => {
      if (filters.universityId && student.universityId !== filters.universityId) return false;
      if (filters.facultyId && student.facultyId !== filters.facultyId) return false;
      if (filters.departmentId && student.departmentId !== filters.departmentId) return false;
      if (filters.filiereId && student.filiereId !== filters.filiereId) return false;
      if (filters.level && student.level !== filters.level) return false;
      if (filters.yearEntry && student.yearEntry !== filters.yearEntry) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        return (
          student.fullName.toLowerCase().includes(q) ||
          student.matricule.toLowerCase().includes(q) ||
          student.email.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .map(student => {
      const uni = university.find(u => u.id === student.universityId);
      return { ...student, universityName: uni?.name, university: uni };
    });
};
// ...existing code...