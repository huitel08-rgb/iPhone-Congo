interface TextProps {
  children: React.ReactNode;
  className?: string;
  size?: string;
  color?: string;
}

export default function Text({
  children,
  className = '',
}: TextProps) {
  return (
    <p className={className}>
      {children}
    </p>
  );
}