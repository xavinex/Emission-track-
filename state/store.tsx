
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Dataset, InventoryRun, RunStatus, DatasetStatus, EmissionFactor } from '../types';
import { USERS, DEPARTMENTS, POLLUTANTS, PAKISTAN_GEOGRAPHY, TAXONOMY } from '../constants';

interface AppIssue {
  id: string;
  datasetId: string;
  description: string;
  severity: 'CRITICAL' | 'WARNING' | 'INFO';
  status: 'OPEN' | 'RESOLVED';
  createdAt: string;
}

interface AppState {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  datasets: Dataset[];
  setDatasets: React.Dispatch<React.SetStateAction<Dataset[]>>;
  runs: InventoryRun[];
  setRuns: React.Dispatch<React.SetStateAction<InventoryRun[]>>;
  emissionFactors: EmissionFactor[];
  setEmissionFactors: React.Dispatch<React.SetStateAction<EmissionFactor[]>>;
  issues: AppIssue[];
  setIssues: React.Dispatch<React.SetStateAction<AppIssue[]>>;
  logout: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [issues, setIssues] = useState<AppIssue[]>(() => {
    const saved = localStorage.getItem('issues');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'iss-1', datasetId: 'ds-2023-003', description: 'Outlier detected in Sindh power plant fuel consumption (300% increase from 2022).', severity: 'CRITICAL', status: 'OPEN', createdAt: '2024-02-11T11:00:00Z' },
      { id: 'iss-2', datasetId: 'ds-2023-003', description: 'Missing uncertainty parameters for N2O in gas turbines.', severity: 'WARNING', status: 'OPEN', createdAt: '2024-02-12T09:00:00Z' },
    ];
  });

  const [datasets, setDatasets] = useState<Dataset[]>(() => {
    const saved = localStorage.getItem('datasets');
    if (saved) return JSON.parse(saved);
    
    return [
      {
        id: 'ds-2023-001',
        departmentId: 'dep-agri',
        year: 2023,
        status: DatasetStatus.APPROVED,
        rawFileHash: 'sha256:8f3c...',
        s3Url: 's3://epa/2023/agri_punjab_v2.csv',
        records: [
          { id: 'r1', requestId: 'q-1', districtId: 'lhr', taxonomyCode: '3A1', pollutantId: 'ch4', value: 1250, unit: 'heads', uncertaintyPercent: 12, year: 2023 },
          { id: 'r2', requestId: 'q-1', districtId: 'fsd', taxonomyCode: '3A1', pollutantId: 'ch4', value: 3400, unit: 'heads', uncertaintyPercent: 12, year: 2023 }
        ],
        createdAt: '2023-11-15T10:00:00Z'
      },
      {
        id: 'ds-2023-002',
        departmentId: 'dep-transport',
        year: 2023,
        status: DatasetStatus.SUBMITTED,
        rawFileHash: 'sha256:2a1b...',
        s3Url: 's3://epa/2023/transport_sindh.csv',
        records: [],
        createdAt: '2024-01-05T14:30:00Z'
      },
      {
        id: 'ds-2023-003',
        departmentId: 'dep-energy',
        year: 2023,
        status: DatasetStatus.ISSUE_RAISED,
        rawFileHash: 'sha256:99ff...',
        s3Url: 's3://epa/2023/power_generation_national.csv',
        records: [],
        createdAt: '2024-02-10T09:15:00Z'
      },
      {
        id: 'ds-2023-004',
        departmentId: 'dep-waste',
        year: 2023,
        status: DatasetStatus.DRAFT,
        rawFileHash: 'N/A',
        s3Url: 'N/A',
        records: [],
        createdAt: '2024-03-01T16:00:00Z'
      }
    ];
  });

  const [runs, setRuns] = useState<InventoryRun[]>(() => {
    const saved = localStorage.getItem('runs');
    if (saved) return JSON.parse(saved);

    return [
      {
        id: 'RUN-2020-FINAL',
        reportingYear: 2020,
        status: RunStatus.FROZEN,
        configSnapshot: { method: 'IPCC Tier 1', tools: 'Pak-V1' },
        datasetIds: ['ds-2020-01'],
        efVersionIds: ['ef-v1'],
        results: [],
        frozenAt: '2021-06-15T12:00:00Z'
      },
      {
        id: 'RUN-2021-FINAL',
        reportingYear: 2021,
        status: RunStatus.PUBLISHED,
        configSnapshot: { method: 'IPCC Tier 1', tools: 'Pak-V1' },
        datasetIds: ['ds-2021-01'],
        efVersionIds: ['ef-v1'],
        results: [],
        publishedAt: '2022-08-10T15:00:00Z'
      },
      {
        id: 'RUN-2022-APPROVED',
        reportingYear: 2022,
        status: RunStatus.COMPLETED,
        configSnapshot: { method: 'IPCC Tier 2' },
        datasetIds: ['ds-2022-01'],
        efVersionIds: ['ef-v2'],
        results: [
           { districtId: 'lhr', pollutantId: 'co2', category: '1A1a', emissions: 1200, co2e: 1200, uncertainty: 5.5 },
           { districtId: 'khi-c', pollutantId: 'ch4', category: '3A1', emissions: 450, co2e: 12600, uncertainty: 15.2 }
        ],
        createdAt: '2023-09-10T15:00:00Z'
      }
    ] as any[];
  });

  const [emissionFactors, setEmissionFactors] = useState<EmissionFactor[]>(() => {
    const saved = localStorage.getItem('efs');
    if (saved) return JSON.parse(saved);

    return [
      { id: 'ef-agri-ch4', taxonomyCode: '3A1', pollutantId: 'ch4', value: 58.2, unit: 'kg/head/year', uncertaintyPercent: 15, version: 'v2023.1', status: 'ACTIVE', citation: 'IPCC 2006, Vol 4, Table 10.11' },
      { id: 'ef-trans-co2', taxonomyCode: '1A3b', pollutantId: 'co2', value: 2.32, unit: 'kg/liter', uncertaintyPercent: 3.5, version: 'v2023.1', status: 'ACTIVE', citation: 'Local Study 2022' },
      { id: 'ef-power-co2', taxonomyCode: '1A1a', pollutantId: 'co2', value: 0.85, unit: 'kg/kWh', uncertaintyPercent: 7.0, version: 'v2023.1', status: 'ACTIVE', citation: 'NEPRA 2023' },
      { id: 'ef-cement-co2', taxonomyCode: '2A1', pollutantId: 'co2', value: 0.52, unit: 't/t clinker', uncertaintyPercent: 5.0, version: 'v2023.1', status: 'ACTIVE', citation: 'IPCC 2006, Vol 3' }
    ];
  });

  useEffect(() => {
    if (currentUser) localStorage.setItem('currentUser', JSON.stringify(currentUser));
    else localStorage.removeItem('currentUser');
  }, [currentUser]);

  useEffect(() => { localStorage.setItem('datasets', JSON.stringify(datasets)); }, [datasets]);
  useEffect(() => { localStorage.setItem('runs', JSON.stringify(runs)); }, [runs]);
  useEffect(() => { localStorage.setItem('efs', JSON.stringify(emissionFactors)); }, [emissionFactors]);
  useEffect(() => { localStorage.setItem('issues', JSON.stringify(issues)); }, [issues]);

  const logout = () => { setCurrentUser(null); };

  return (
    <AppContext.Provider value={{ 
      currentUser, setCurrentUser, datasets, setDatasets, runs, setRuns,
      emissionFactors, setEmissionFactors, issues, setIssues, logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppState must be used within AppProvider');
  return context;
};
