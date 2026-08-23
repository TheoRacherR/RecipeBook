interface InputProps {
  label?: string;
  className?: string;
  nativeOptions: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
}

export const Input = ({ label, className, nativeOptions }: InputProps) => {
  return (
    <>
      {label && (
        <label className="block text-sm font-medium mb-1.5">{label}</label>
      )}
      <input
        className={`w-full bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 focus:border-(--accent) transition-colors ${className ?? ''}`}
        {...nativeOptions}
      />
    </>
  );
};
