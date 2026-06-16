import React from "react";

interface AlertProps {
  variant: "error" | "success";
  title?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export function Alert({ variant, title, children, action }: AlertProps) {
  if (variant === "error") {
    return (
      <div className="mb-6 rounded-md bg-danger/10 p-4">
        {title ? (
          <>
            <h3 className="text-sm font-medium text-danger">{title}</h3>
            <div className="mt-2 text-sm text-danger/80">{children}</div>
          </>
        ) : (
          <p className="text-sm font-medium text-danger">{children}</p>
        )}
        {action && <div className="mt-4">{action}</div>}
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-md bg-primary/10 p-4">
      <div className="flex">
        <div className="ml-3">
          {title && <h3 className="text-sm font-medium text-navy">{title}</h3>}
          <div className="mt-2 text-sm text-navy/80">
            {children}
          </div>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </div>
  );
}
