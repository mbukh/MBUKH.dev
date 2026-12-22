import { createContext, use, useState } from 'react';
import { cn } from '../utils/cn';

const CollapseContext = createContext<{
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  withTeaser: boolean;
}>({
  isOpen: false,
  // biome-ignore lint/suspicious/noEmptyBlockStatements: there is nothing to open outside a Collapse.
  setIsOpen: () => {},
  withTeaser: false,
});

export const Collapse = ({
  expanded = false,
  withTeaser = false,
  children,
}: {
  expanded?: boolean;
  withTeaser?: boolean;
  children: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(expanded);

  return <CollapseContext value={{ isOpen, setIsOpen, withTeaser }}>{children}</CollapseContext>;
};

export const CollapseTrigger = ({ children }: { children: React.ReactNode }) => {
  const { isOpen, setIsOpen } = use(CollapseContext);

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={() => setIsOpen(!isOpen)}
      className="flex cursor-pointer items-center gap-3"
    >
      {children}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={cn(
          'size-6 fill-none stroke-current stroke-2 opacity-60 transition-transform',
          isOpen && 'rotate-180',
        )}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
};

export const CollapseContent = ({ children }: { children: React.ReactNode }) => {
  const { isOpen, withTeaser, setIsOpen } = use(CollapseContext);

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-all duration-300 ease-in-out',
        { 'max-h-[75rem] opacity-100': isOpen },
        { 'max-h-24': withTeaser && !isOpen },
        { 'max-h-0': !isOpen && !withTeaser },
      )}
    >
      {/* A larger click target; the trigger button does the same for keyboards and screen readers. */}
      <div
        aria-hidden
        onClick={() => !isOpen && setIsOpen(true)}
        className={cn(
          'absolute bottom-0 w-full',
          'bg-linear-to-b from-transparent via-transparent via-10% to-black duration-300',
          withTeaser && !isOpen ? 'h-28 cursor-pointer' : 'h-0',
        )}
      ></div>
      {children}
    </div>
  );
};
