import React from "react";

interface CheckboxProps {
  id: string;
  name: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function Checkbox({ id, name, label, checked, onChange, className = "" }: CheckboxProps) {
  return (
    <div className={`flex items-center ${className}`}>
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-muted/30 text-primary focus:ring-primary"
      />
      <label htmlFor={id} className="ml-3 block text-sm leading-6 text-navy">
        {label}
      </label>
    </div>
  );
}
