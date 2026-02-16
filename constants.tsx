
import { UserRole, Pollutant, Geography, Department, User } from './types';

export const PAKISTAN_GEOGRAPHY: Geography[] = [
  // Provinces
  { id: 'punjab', name: 'Punjab', type: 'PROVINCE' },
  { id: 'sindh', name: 'Sindh', type: 'PROVINCE' },
  { id: 'kp', name: 'Khyber Pakhtunkhwa', type: 'PROVINCE' },
  { id: 'balochistan', name: 'Balochistan', type: 'PROVINCE' },
  { id: 'ict', name: 'Islamabad Capital Territory', type: 'PROVINCE' },
  { id: 'gb', name: 'Gilgit-Baltistan', type: 'PROVINCE' },
  { id: 'ajk', name: 'Azad Jammu & Kashmir', type: 'PROVINCE' },
  
  // Districts - Punjab
  { id: 'lhr', name: 'Lahore', type: 'DISTRICT', parentId: 'punjab' },
  { id: 'fsd', name: 'Faisalabad', type: 'DISTRICT', parentId: 'punjab' },
  { id: 'mul', name: 'Multan', type: 'DISTRICT', parentId: 'punjab' },
  { id: 'rwp', name: 'Rawalpindi', type: 'DISTRICT', parentId: 'punjab' },
  
  // Districts - Sindh
  { id: 'khi-s', name: 'Karachi South', type: 'DISTRICT', parentId: 'sindh' },
  { id: 'khi-c', name: 'Karachi Central', type: 'DISTRICT', parentId: 'sindh' },
  { id: 'hyd', name: 'Hyderabad', type: 'DISTRICT', parentId: 'sindh' },
  { id: 'suk', name: 'Sukkur', type: 'DISTRICT', parentId: 'sindh' },
  
  // Districts - KP
  { id: 'psw', name: 'Peshawar', type: 'DISTRICT', parentId: 'kp' },
  { id: 'abt', name: 'Abbottabad', type: 'DISTRICT', parentId: 'kp' },
  { id: 'swat', name: 'Swat', type: 'DISTRICT', parentId: 'kp' },
  
  // Districts - Balochistan
  { id: 'qta', name: 'Quetta', type: 'DISTRICT', parentId: 'balochistan' },
  { id: 'gwd', name: 'Gwadar', type: 'DISTRICT', parentId: 'balochistan' },
  
  // ICT
  { id: 'isb', name: 'Islamabad', type: 'DISTRICT', parentId: 'ict' },
];

export const DEPARTMENTS: Department[] = [
  { id: 'dep-agri', name: 'Ministry of National Food Security & Research', focalPersonId: 'user-ali' },
  { id: 'dep-energy', name: 'Ministry of Energy (Power Division)', focalPersonId: 'user-fatima' },
  { id: 'dep-transport', name: 'National Highway Authority / Transport Dept', focalPersonId: 'user-ahmed' },
  { id: 'dep-waste', name: 'Provincial Waste Management Boards', focalPersonId: 'user-zain' },
  { id: 'dep-ind', name: 'Ministry of Industries & Production', focalPersonId: 'user-indust' },
];

export const USERS: User[] = [
  { id: 'admin-1', name: 'Dr. Tariq Khan', email: 'tariq.k@pak-epa.gov.pk', role: UserRole.ADMIN },
  { id: 'user-ali', name: 'Ali Raza', email: 'ali.raza@mnfsr.gov.pk', role: UserRole.FOCAL_PERSON, departmentId: 'dep-agri' },
  { id: 'user-fatima', name: 'Fatima Malik', email: 'fatima.m@energy.gov.pk', role: UserRole.FOCAL_PERSON, departmentId: 'dep-energy' },
  { id: 'user-ahmed', name: 'Ahmed Sheikh', email: 'ahmed.s@transport.gov.pk', role: UserRole.FOCAL_PERSON, departmentId: 'dep-transport' },
  { id: 'rev-1', name: 'Sara Ahmed', email: 'sara.qa@pak-epa.gov.pk', role: UserRole.TECHNICAL_REVIEWER },
  { id: 'mgr-1', name: 'Usman Ghani', email: 'usman.g@pak-epa.gov.pk', role: UserRole.INVENTORY_MANAGER },
  { id: 'exec-1', name: 'DG EPA Pakistan', email: 'dg.epa@environment.gov.pk', role: UserRole.EXECUTIVE },
];

export const POLLUTANTS: Pollutant[] = [
  { id: 'co2', code: 'CO2', name: 'Carbon Dioxide', isGHG: true, gwp: 1 },
  { id: 'ch4', code: 'CH4', name: 'Methane', isGHG: true, gwp: 28 },
  { id: 'n2o', code: 'N2O', name: 'Nitrous Oxide', isGHG: true, gwp: 265 },
  { id: 'hfcs', code: 'HFCs', name: 'Hydrofluorocarbons', isGHG: true, gwp: 1385 },
  { id: 'pm25', code: 'PM2.5', name: 'Particulate Matter 2.5', isGHG: false, gwp: 0 },
  { id: 'sox', code: 'SOx', name: 'Sulfur Oxides', isGHG: false, gwp: 0 },
  { id: 'nox', code: 'NOx', name: 'Nitrogen Oxides', isGHG: false, gwp: 0 },
];

export const TAXONOMY = [
  { code: '1A1a', name: 'Electricity Generation' },
  { code: '1A2', name: 'Manufacturing Industries' },
  { code: '1A3b', name: 'Road Transportation' },
  { code: '2A1', name: 'Cement Production' },
  { code: '3A1', name: 'Enteric Fermentation' },
  { code: '3B1', name: 'Forest Land' },
  { code: '5A', name: 'Solid Waste Disposal' },
  { code: '5C1', name: 'Incineration of Waste' },
];
