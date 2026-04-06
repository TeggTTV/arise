type OptionButtonProps = {
  label: string;
  selected: boolean;
  onSelect: () => void;
};

export function OptionButton({ label, selected, onSelect }: OptionButtonProps) {
  return (
    <button
      className={`w-full rounded-[1.2rem] border px-4 py-4 text-left text-sm transition ${selected ? "border-blue-400/40 bg-blue-400/10 text-[var(--text-primary)] shadow-[0_0_18px_rgba(74,158,255,0.14)]" : "border-white/10 bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-white/18 hover:text-[var(--text-primary)]"}`}
      onClick={onSelect}
      type="button"
    >
      <span className="font-medium">{label}</span>
    </button>
  );
}
