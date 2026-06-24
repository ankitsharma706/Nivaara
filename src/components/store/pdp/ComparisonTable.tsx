import React from 'react';
import { Check, X } from 'lucide-react';

export function ComparisonTable() {
  const features = [
    { name: '100% Organic', p1: true, p2: false, p3: true },
    { name: 'Doctor Approved', p1: true, p2: false, p3: false },
    { name: 'Clinically Tested', p1: true, p2: true, p3: false },
    { name: 'Sustainably Sourced', p1: true, p2: false, p3: false },
  ];

  return (
    <div className="py-10 border-t border-nivarra-border/50 overflow-x-auto">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        How We Compare
      </h2>
      
      <table className="w-full min-w-[500px] border-collapse">
        <thead>
          <tr>
            <th className="text-left py-4 px-4 border-b border-nivarra-border text-sm font-bold text-nivarra-text-secondary w-1/3">Features</th>
            <th className="py-4 px-4 border-b-2 border-nivarra-rose text-sm font-black text-nivarra-rose bg-[#fce8f0]/30 dark:bg-[#c4789e]/10 w-1/4 rounded-t-xl">This Product</th>
            <th className="py-4 px-4 border-b border-nivarra-border text-sm font-bold text-nivarra-text-secondary w-1/4">Brand X</th>
            <th className="py-4 px-4 border-b border-nivarra-border text-sm font-bold text-nivarra-text-secondary w-1/4">Brand Y</th>
          </tr>
        </thead>
        <tbody>
          {features.map((feat, i) => (
            <tr key={i} className="border-b border-nivarra-border/50">
              <td className="py-4 px-4 text-sm font-medium text-nivarra-text-primary">{feat.name}</td>
              <td className="py-4 px-4 text-center bg-[#fce8f0]/30 dark:bg-[#c4789e]/10">
                {feat.p1 ? <Check size={18} className="text-emerald-500 mx-auto" /> : <X size={18} className="text-red-400 mx-auto" />}
              </td>
              <td className="py-4 px-4 text-center">
                {feat.p2 ? <Check size={18} className="text-emerald-500 mx-auto" /> : <X size={18} className="text-red-400 mx-auto" />}
              </td>
              <td className="py-4 px-4 text-center">
                {feat.p3 ? <Check size={18} className="text-emerald-500 mx-auto" /> : <X size={18} className="text-red-400 mx-auto" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
