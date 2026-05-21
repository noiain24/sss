import React, { useRef, useState, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RotateCcw } from 'lucide-react';
import { MaintenanceRecord, EquipmentType } from '../types';
import { cn } from '../lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (record: Partial<MaintenanceRecord>) => void;
  initialData?: MaintenanceRecord | null;
}

export default function MaintenanceForm({ isOpen, onClose, onSubmit, initialData }: Props) {
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [formData, setFormData] = useState<Partial<MaintenanceRecord>>({
    date: new Date().toISOString().split('T')[0],
    roomNumber: '',
    equipmentType: 'PC',
    symptom: '',
    details: '',
    teacherName: '',
    status: 'Pending',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        roomNumber: '',
        equipmentType: 'PC',
        symptom: '',
        details: '',
        teacherName: '',
        status: 'Pending',
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let signature = formData.signature;
    
    if (sigCanvas.current && !sigCanvas.current.isEmpty()) {
      signature = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
    }

    onSubmit({ ...formData, signature });
    onClose();
  };

  const clearSignature = () => {
    sigCanvas.current?.clear();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">
                {initialData ? 'Edit Report' : 'New Repair Report'}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-50 text-slate-400 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="flex gap-4">
                <div className="flex-1 space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Room</label>
                  <input
                    type="text"
                    required
                    placeholder="Room #"
                    value={formData.roomNumber}
                    onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Equipment Type</label>
                <select
                  value={formData.equipmentType}
                  onChange={(e) => setFormData({ ...formData, equipmentType: e.target.value as EquipmentType })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none"
                >
                  {['PC', 'Mic', 'Speaker', 'TV', 'Cable', 'Others'].map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Reporter Name</label>
                <input
                  type="text"
                  required
                  placeholder="Prof. / Mr. / Ms."
                  value={formData.teacherName}
                  onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Symptom</label>
                <textarea
                  required
                  placeholder="Describe the issue..."
                  value={formData.symptom}
                  onChange={(e) => setFormData({ ...formData, symptom: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Digital Signature</label>
                  <button
                    type="button"
                    onClick={clearSignature}
                    className="text-[10px] text-rose-500 font-bold uppercase hover:bg-rose-50 px-2 py-0.5 rounded transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <div className="border border-slate-100 rounded bg-slate-50/50 overflow-hidden h-24 relative flex items-center justify-center">
                  <SignatureCanvas
                    ref={sigCanvas}
                    penColor="navy"
                    canvasProps={{ className: 'w-full h-full cursor-crosshair z-10' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                    <Save className="w-12 h-12" />
                  </div>
                </div>
              </div>

              {initialData && (
                <div className="pt-4 border-t border-slate-100 space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Report Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm focus:outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Successfully Repaired">Fixed</option>
                    <option value="Cannot Repair">Cannot Repair</option>
                  </select>
                </div>
              )}
            </form>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50">
              <button
                type="submit"
                onClick={handleSubmit}
                className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-[0.98]"
              >
                {initialData ? 'Save Changes' : 'Submit Report'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
