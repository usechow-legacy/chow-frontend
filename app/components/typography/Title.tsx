type Props = {
  children: React.ReactNode;
};

export default function TypographyH3({ children }: Props) {
  return <h3 className="text-2xl font-semibold tracking-tight scroll-m-20">{children}</h3>;
}
