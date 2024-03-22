type Props = {
  children: React.ReactNode;
};

export default function Heading({ children }: Props) {
  return <h4 className="font-semibold tracking-tight scroll-m-20">{children}</h4>;
}
