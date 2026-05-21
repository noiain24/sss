import React from 'react';
import { Search, Download, Edit3, Trash2 } from 'lucide-react';
import { MaintenanceRecord, EquipmentType, RepairStatus } from '../types';
import { cn, exportToCSV } from '../lib/utils';

interface Props {
  records: MaintenanceRecord[];
  onEdit: (record: MaintenanceRecord) => void;
  onDelete: (id: string) => void;
}

export default function MaintenanceTable({ records, onEdit, onDelete }: Props) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterType, setFilterType] = React.useState<EquipmentType | 'All'>('All');

  const filteredRecords = records.filter(record => {
    const matchesSearch = 
      record.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.symptom.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'All' || record.equipmentType === filterType;
    return matchesSearch && matchesType;
  });

  const getStatusColor = (status: RepairStatus) => {
    switch (status) {
      case 'Successfully Repaired': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Cannot Repair': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
        <h2 className="font-bold text-slate-800 shrink-0">Recent Activity</h2>
        
        <div className="flex flex-1 w-full md:w-auto items-center gap-3 justify-end">
          <div className="relative flex-1 md:flex-none max-w-sm">
            <Search className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 w-4 h-4 pointer-events-none mt-2.5" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-1.5 text-xs w-full focus:outline-none focus:ring-2 focus:ring-blue-500/10" 
              placeholder="Filter activity..."
            />
          </div>

          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg py-1.5 px-3 focus:outline-none text-slate-500"
          >
            <option value="All">All Equipment</option>
            {['PC', 'Mic', 'Speaker', 'TV', 'Cable', 'Others'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <button 
            onClick={() => exportToCSV(filteredRecords, 'MaintenanceReport')}
            className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-tight hover:bg-slate-50 text-slate-600 transition-colors shrink-0"
          >
            <Download className="w-3 h-3" /> Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider sticky top-0">
            <tr className="border-b border-slate-100">
              <th className="px-6 py-3">Date / Teacher</th>
              <th className="px-6 py-3">Room</th>
              <th className="px-6 py-3">Item</th>
              <th className="px-6 py-3">Symptom</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{record.teacherName}</div>
                    <div className="text-slate-400 text-[10px]">{record.date}</div>
                  </td>
                  <td className="px-6 py-4 font-mono text-blue-600 font-medium">{record.roomNumber}</td>
                  <td className="px-6 py-4 text-slate-600">{record.equipmentType}</td>
                  <td className="px-6 py-4">
                    <div className="text-slate-500 line-clamp-1 max-w-[200px]" title={record.symptom}>
                      {record.symptom}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold border", getStatusColor(record.status))}>
                      {record.status === 'Successfully Repaired' ? 'Fixed' : record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-10 md:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onEdit(record)}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onDelete(record.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                  No activity found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
