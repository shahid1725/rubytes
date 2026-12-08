import { CircleAlert, ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

const control =
  "peer block w-full rounded-btn border bg-white px-4 text-base text-onyx transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-transparent focus:border-ruby focus:shadow-[0_0_0_3px_rgb(176_18_59/0.14)] focus-visible:outline-none";

const labelBase =
  "pointer-events-none absolute left-4 origin-left text-stone transition-all duration-150 ease-out-soft";

/** Floats when the field has a value or focus (uses the placeholder-shown trick). */
const floatingLabel = cn(
  labelBase,
  "top-2 text-xs font-medium",
  "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal",
  "peer-focus:top-2 peer-focus:text-xs peer-focus:font-medium peer-focus:text-ruby",
);

function FieldShell({
  id,
  error,
  hint,
  children,
}: {
  id: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="relative">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-ruby" role="alert">
          <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 text-sm text-stone">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type BaseProps = { id: string; label: string; error?: string; hint?: ReactNode; optional?: boolean };

export function TextField({
  id,
  label,
  error,
  hint,
  optional,
  ...rest
}: BaseProps & ComponentProps<"input">) {
  return (
    <FieldShell id={id} error={error} hint={hint}>
      <input
        id={id}
        name={id}
        placeholder=" "
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "h-14 pt-5", error ? "border-ruby" : "border-line")}
        {...rest}
      />
      <label htmlFor={id} className={floatingLabel}>
        {label}
        {optional && <span className="text-stone/80"> (optional)</span>}
      </label>
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  optional,
  ...rest
}: BaseProps & ComponentProps<"textarea">) {
  return (
    <FieldShell id={id} error={error} hint={hint}>
      <textarea
        id={id}
        name={id}
        placeholder=" "
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "min-h-36 resize-y pt-7 pb-3", error ? "border-ruby" : "border-line")}
        {...rest}
      />
      <label htmlFor={id} className={floatingLabel}>
        {label}
        {optional && <span className="text-stone/80"> (optional)</span>}
      </label>
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  options,
  placeholder = "Select…",
  ...rest
}: BaseProps & ComponentProps<"select"> & { options: readonly string[]; placeholder?: string }) {
  return (
    <FieldShell id={id} error={error} hint={hint}>
      <select
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "h-14 appearance-none pt-5 pr-10", error ? "border-ruby" : "border-line")}
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={cn(labelBase, "top-2 text-xs font-medium peer-focus:text-ruby")}>
        {label}
      </label>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-stone"
      />
    </FieldShell>
  );
}
