export type ApplicationType = 'Job' | 'Internship';

export type ApplicationStatus = 
  | 'Applied (Pending)'
  | 'Viewed by Employer'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Interview Passed'
  | 'Offer Received'
  | 'Internship Accepted'
  | 'Rejected'
  | 'Expired / No Response';

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Applied (Pending)',
  'Viewed by Employer',
  'Shortlisted',
  'Interview Scheduled',
  'Interview Passed',
  'Offer Received',
  'Internship Accepted',
  'Rejected',
  'Expired / No Response',
];

export interface Application {
  id: string;
  type: ApplicationType;
  jobTitle: string;
  company: string;
  location: string;
  allowance: string;
  platform: string;
  applicationDate: string;
  deadline?: string;
  status: ApplicationStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export const getStatusCategory = (status: ApplicationStatus): 'pending' | 'viewed' | 'progress' | 'success' | 'expired' => {
  switch (status) {
    case 'Applied (Pending)':
      return 'pending';
    case 'Viewed by Employer':
      return 'viewed';
    case 'Shortlisted':
    case 'Interview Scheduled':
    case 'Interview Passed':
      return 'progress';
    case 'Offer Received':
    case 'Internship Accepted':
      return 'success';
    case 'Rejected':
    case 'Expired / No Response':
      return 'expired';
    default:
      return 'pending';
  }
};

// Default data from the original internships
export const defaultApplications: Application[] = [
  { id: "1", type: "Internship", jobTitle: "Internship for Computer/IT Students", company: "Intelli-Mark Consolidated Sdn Bhd", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "2", type: "Internship", jobTitle: "Web Development, Information System", company: "Intelli-Mark Consolidated Sdn Bhd", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "3", type: "Internship", jobTitle: "UI/UX Designer, Information System", company: "Intelli-Mark Consolidated Sdn Bhd", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "4", type: "Internship", jobTitle: "Intern, Developer (.NET)", company: "Malayan Flour Mills Berhad", location: "Kuala Lumpur", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "5", type: "Internship", jobTitle: "Intern, Software Engineer", company: "Juris Technologies Sdn Bhd", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "6", type: "Internship", jobTitle: "Digital Transformation & Automation Internship", company: "AGOS ASIA SDN BHD", location: "Kuala Lumpur", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Expired / No Response", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "7", type: "Internship", jobTitle: "Game Programmer Intern", company: "IPGMY (KL) SDN. BHD.", location: "Kuala Lumpur", allowance: "900–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Expired / No Response", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "8", type: "Internship", jobTitle: "Unity Programmer Intern", company: "IPGMY (KL) SDN. BHD.", location: "Kuala Lumpur", allowance: "900–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "9", type: "Internship", jobTitle: "IT Interns (Jan/Feb Intake)", company: "Alliance Bank Malaysia Berhad", location: "Kuala Lumpur", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "10", type: "Internship", jobTitle: "Internship (Software Engineer - Technical)", company: "ALPHAWAVE INNOVATIONS SDN. BHD.", location: "Kuala Lumpur", allowance: "1000–1200", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "11", type: "Internship", jobTitle: "IT Infra Internship (System Engineer)", company: "iFAST Global Hub AI Sdn Bhd", location: "Kuala Lumpur", allowance: "1500–2000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "12", type: "Internship", jobTitle: "System Admin Internship", company: "Extol Corporation Sdn Bhd", location: "Kuala Lumpur", allowance: "600–800", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "13", type: "Internship", jobTitle: "Internship - Software Developer", company: "Ingenious Lab Sdn Bhd", location: "Kuala Lumpur", allowance: "800–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "14", type: "Internship", jobTitle: "Internship for Technical (CS / IT)", company: "FORTESYS SDN. BHD.", location: "Puchong, Selangor", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "15", type: "Internship", jobTitle: "Intern (Programmer / Computer Science)", company: "Wealth Mastery Academy Sdn Bhd", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "16", type: "Internship", jobTitle: "Intern, Project Management", company: "AirAsia", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "17", type: "Internship", jobTitle: "IT Intern / IT Executive", company: "Hiap Teck Venture Berhad", location: "Klang, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "18", type: "Internship", jobTitle: "Internship Opportunities - IT Dept", company: "Popular Book Co. (Malaysia) Sdn. Bhd.", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "19", type: "Internship", jobTitle: "Software Engineer (Student Internship)", company: "NETIZEN TESTING SDN. BHD.", location: "Glenmarie, Selangor", allowance: "1000–1500", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Viewed by Employer", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "20", type: "Internship", jobTitle: "Internship for Software Engineer", company: "Mydigital Contractor Sdn Bhd", location: "Subang Jaya, Selangor", allowance: "900–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "21", type: "Internship", jobTitle: "Product & Systems Intern", company: "IPEC Project Systems Sdn Bhd", location: "Petaling Jaya, Selangor", allowance: "900", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "22", type: "Internship", jobTitle: "Intern - Data Science (Sustainability)", company: "Sunway Property", location: "Bandar Sunway, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "23", type: "Internship", jobTitle: "Software Developer Internship", company: "Meng Kah Auto Parts Trading Sdn Bhd", location: "Puchong, Selangor", allowance: "1000–1200", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Viewed by Employer", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "24", type: "Internship", jobTitle: "Software QA Engineering Intern", company: "Sunway Berhad", location: "Bandar Sunway, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "25", type: "Internship", jobTitle: "Intern, IT Governance", company: "AirAsia", location: "Kuala Lumpur City Centre", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "26", type: "Internship", jobTitle: "IT Intern - Subang Jaya", company: "Rentokil Initial (M) Sdn Bhd", location: "Shah Alam, Selangor", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "27", type: "Internship", jobTitle: "Intern, Programmer / IT Support", company: "Websys Solutions Sdn Bhd", location: "Puchong, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "28", type: "Internship", jobTitle: "Software Engineer - Internship", company: "Experian Information Services Malaysia Sdn Bhd", location: "Mid Valley City, Kuala Lumpur", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "29", type: "Internship", jobTitle: "Internship - Automation Developer", company: "DHL Asia Pacific Shared Services Sdn Bhd", location: "Damansara, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "30", type: "Internship", jobTitle: "IT Intern", company: "Solid Corporation Sdn Bhd", location: "Johor Bahru, Johor", allowance: "600–800", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "31", type: "Internship", jobTitle: "Digital Technology Intern", company: "The Alice Smith School", location: "Seri Kembangan, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "32", type: "Internship", jobTitle: "IT Graduate Trainee (Internship)", company: "TESS International Group", location: "Petaling Jaya, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "33", type: "Internship", jobTitle: "IT Internship - Technical Support", company: "MOG Group of Companies", location: "Kajang, Selangor", allowance: "1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "34", type: "Internship", jobTitle: "Internship Program - MIS / IT", company: "Vitally Sdn Bhd", location: "Muar, Johor", allowance: "1000–1200", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "35", type: "Internship", jobTitle: "Internship (IT Sales & Technical Support)", company: "CTC Global Sdn Bhd", location: "Johor Bahru, Johor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "36", type: "Internship", jobTitle: "Intern for IT Department", company: "Munchy Food Industries Sdn Bhd", location: "Batu Pahat, Johor", allowance: "800–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "37", type: "Internship", jobTitle: "Digital Marketing / Full Stack / AI Intern", company: "COS GREAT TRADING", location: "Kuala Lumpur", allowance: "800–1200", platform: "JobStreet", applicationDate: "30-Dec-25", status: "Viewed by Employer", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "38", type: "Internship", jobTitle: "Internship for Computer / IT Students", company: "FootfallCam", location: "Kuala Lumpur", allowance: "800–1200", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "39", type: "Internship", jobTitle: "Internship for Computer/IT Students", company: "Integro Technologies Sdn Bhd", location: "Kuala Lumpur", allowance: "800–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "40", type: "Internship", jobTitle: "IT Intern", company: "aimAI Malaysia Sdn. Bhd.", location: "Kuala Lumpur", allowance: "1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "41", type: "Internship", jobTitle: "Internship, Information Technology", company: "Allianz Malaysia Berhad", location: "Kuala Lumpur", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "42", type: "Internship", jobTitle: "Intern - IT", company: "Quantios (Malaysia) Sdn Bhd", location: "Serdang, Selangor", allowance: "", platform: "Company Website", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "43", type: "Internship", jobTitle: "IT Support Internship", company: "JCL Credit Leasing Sdn Bhd", location: "Kuala Lumpur", allowance: "800–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "44", type: "Internship", jobTitle: "Internship Opportunity – IT", company: "MLM Packaging Sdn. Bhd", location: "Seri Kembangan, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "45", type: "Internship", jobTitle: "Gaming Developer Intern", company: "IPGMY (KL) SDN. BHD.", location: "Kuala Lumpur", allowance: "900–1000", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "46", type: "Internship", jobTitle: "IT Application Support Intern", company: "CHERY Corporate Malaysia Sdn Bhd", location: "Kuala Lumpur", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "47", type: "Internship", jobTitle: "Software Developer (Internship)", company: "Prestige Atlantic Asia Sdn Bhd", location: "Kuala Lumpur", allowance: "1200–1500", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "48", type: "Internship", jobTitle: "Internship (Pasir Gudang)", company: "Mewah Group", location: "Pasir Gudang, Johor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "49", type: "Internship", jobTitle: "Internship - IT Service Quality", company: "Experian Marketing Services (Malaysia) Sdn Bhd", location: "Cyberjaya, Selangor", allowance: "", platform: "JobStreet", applicationDate: "29-Dec-25", status: "Applied (Pending)", notes: "", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: "50", type: "Internship", jobTitle: "Internship - Digital Project", company: "IOI City Mall", location: "Putrajaya", allowance: "", platform: "JobStreet", applicationDate: "11-Dec-25", status: "Shortlisted", notes: "Strong interest shown", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

export const getUniqueLocations = (applications: Application[]): string[] => {
  return [...new Set(applications.map(a => a.location))].sort();
};

export const getUniquePlatforms = (applications: Application[]): string[] => {
  return [...new Set(applications.map(a => a.platform))].sort();
};

export const getUniqueCompanies = (applications: Application[]): string[] => {
  return [...new Set(applications.map(a => a.company))].sort();
};
