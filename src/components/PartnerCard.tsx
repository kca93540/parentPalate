import Image from 'next/image';
import { PartnerOption } from '@/lib/partners/adapter';

export function PartnerCard({
  option,
  selected,
  onSelect
}: {
  option: PartnerOption;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left transition ${
        selected ? 'border-brand-400 bg-brand-50' : 'border-slate-100 bg-white'
      }`}
    >
      <Image src={option.logo} alt={option.label} width={96} height={32} />
      <div>
        <p className="text-sm font-semibold text-slate-900">{option.label}</p>
        <p className="text-xs text-slate-500">{option.description}</p>
      </div>
    </button>
  );
}
