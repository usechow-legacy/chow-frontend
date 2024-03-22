type Props = {
  children: React.ReactNode;
};

export default function Paragraph({ children }: Props) {
  return <p className="leading-7">{children}</p>;
}
