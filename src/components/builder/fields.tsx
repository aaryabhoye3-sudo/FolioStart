import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { useId } from 'react';

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: ReactNode;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {hint && <p className="mb-1.5 text-xs text-slate-500">{hint}</p>}
      {children(id)}
    </div>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-btn border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
    />
  );
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className="w-full rounded-btn border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
    />
  );
}

/** Small, jargon-free guidance shown under inputs */
export function Tip({ children }: { children: ReactNode }) {
  return (
    <p className="mt-1.5 flex gap-1.5 text-xs leading-relaxed text-brand-700">
      <span aria-hidden="true">💡</span>
      <span>{children}</span>
    </p>
  );
}

export function ReorderButtons({
  onUp,
  onDown,
  upDisabled,
  downDisabled,
  name,
}: {
  onUp: () => void;
  onDown: () => void;
  upDisabled: boolean;
  downDisabled: boolean;
  name: string;
}) {
  const base =
    'flex h-11 w-11 items-center justify-center rounded-btn border border-slate-300 bg-white text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="flex gap-1.5" role="group" aria-label={`Move ${name}`}>
      <button type="button" className={base} onClick={onUp} disabled={upDisabled} aria-label={`Move ${name} up`}>
        ↑
      </button>
      <button type="button" className={base} onClick={onDown} disabled={downDisabled} aria-label={`Move ${name} down`}>
        ↓
      </button>
    </div>
  );
}

export function RemoveButton({ onClick, name }: { onClick: () => void; name: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 items-center gap-1.5 rounded-btn border border-rose-200 bg-white px-3 text-sm font-medium text-rose-700 transition-colors hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-600"
    >
      Remove
      <span className="sr-only">{name}</span>
    </button>
  );
}
