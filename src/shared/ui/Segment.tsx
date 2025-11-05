import React from 'react';

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(' ');
}

export type SegmentProps = {
  icon?: React.ReactNode;
  label: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  open?: boolean;
  disabled?: boolean;
  ariaHasPopup?: 'listbox' | 'dialog' | 'menu' | 'grid' | 'tree' | 'listbox';
  className?: string;
  caret?: boolean;
  buttonRef?: React.Ref<HTMLButtonElement>;
};

const Segment: React.FC<SegmentProps> = ({
  icon,
  label,
  onClick,
  open,
  disabled,
  ariaHasPopup,
  className,
  caret = true,
  buttonRef
}) => {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-haspopup={ariaHasPopup}
      aria-expanded={open}
      disabled={disabled}
      className={cn('seg-btn w-auto shrink-0 text-slate-800', className)}
    >
      {icon && <span className="seg-icon">{icon}</span>}
      <span className="flex-1 min-w-0 truncate whitespace-normal sm:whitespace-nowrap text-left sm:text-center">{label}</span>
      {caret && <span className="seg-caret" aria-hidden="true">▾</span>}
    </button>
  );
};

export default Segment;
export { Segment };
