import React from "react";

interface BaseFormFieldProps {
  id: string;
  label: string;
  name: string;
  value: string;
  required?: boolean;
  className?: string;
}

interface InputProps extends BaseFormFieldProps {
  multiline?: false;
  type?: string;
  autoComplete?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

interface TextareaProps extends BaseFormFieldProps {
  multiline: true;
  rows?: number;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

type FormFieldProps = InputProps | TextareaProps;

export function FormField(props: FormFieldProps) {
  const { id, label, name, value, required, className = "", multiline } = props;
  
  const inputClassName = "block w-full rounded-md border-0 px-3 py-1.5 text-navy shadow-sm ring-1 ring-inset ring-muted/30 placeholder:text-muted/60 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6";

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium leading-6 text-navy">
        {label}
      </label>
      <div className="mt-2">
        {multiline ? (
          <textarea
            id={id}
            name={name}
            rows={(props as TextareaProps).rows || 3}
            required={required}
            value={value}
            onChange={(props as TextareaProps).onChange}
            className={inputClassName}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={(props as InputProps).type || "text"}
            autoComplete={(props as InputProps).autoComplete}
            required={required}
            value={value}
            onChange={(props as InputProps).onChange}
            className={inputClassName}
          />
        )}
      </div>
    </div>
  );
}
