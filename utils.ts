export type EquipmentType = 'PC' | 'Mic' | 'Speaker' | 'TV' | 'Cable' | 'Others';
export type RepairStatus = 'Pending' | 'Successfully Repaired' | 'Cannot Repair';

export interface MaintenanceRecord {
  id: string;
  date: string;
  roomNumber: string;
  equipmentType: EquipmentType;
  symptom: string;
  details: string;
  teacherName: string;
  signature: string; // Base64 string from signature pad
  status: RepairStatus;
  createdAt: string;
}

export interface SheetDBConfig {
  apiUrl: string;
}
