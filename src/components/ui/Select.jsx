import { forwardRef, useId } from "react";
import { baseField, baseLabel, errorField, helpText, errorText } from "./formStyles";

const cx = (...cls) => cls.filter(Boolean).join(" ");

const Select = forwardRef(function Select(
    {
      label,
      id: idProp,
      className,
      containerClassName,
      error,
      help,
      required,
      children,     
      ...props
    },
    ref
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const describedBy = error ? `${id}-error` : help ? `${id}-help` : undefined;
  
    return (
      <div className={cx("w-full", containerClassName)}>
        {label && (
          <label htmlFor={id} className={baseLabel}>
            {label} {required && <span className="text-red-600">*</span>}
          </label>
        )}
        <select
          id={id}
          ref={ref}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cx(
            baseField,
            "appearance-none pr-8 bg-[right_0.65rem_center] bg-no-repeat hover:cursor-pointer",
            error && errorField,
            className
          )}
          {...props}
        >
          {children}
        </select>
        {typeof error === "string" ? (
            <p id={`${id}-error`} className={errorText}>
                {error}
            </p>
        ) : help ? (
            <p id={`${id}-help`} className={helpText}>
                {help}
            </p>
        ) : null}
      </div>
    );
  });
  
  export default Select;