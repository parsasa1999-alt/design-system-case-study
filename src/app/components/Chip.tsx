interface ChipProps {
  children: React.ReactNode;
}

export function Chip({ children }: ChipProps) {
  return (
    <div className="inline-flex items-center px-4 py-2 bg-[#2d1b4e] border border-[#ffabf1]/30 rounded-full text-[#ffabf1] whitespace-nowrap min-w-fit">
      {children}
    </div>
  );
}
