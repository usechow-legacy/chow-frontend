type Props = {
  children: React.ReactNode;
};

export default function Error({ children }: Props) {
  return <p className="mt-1 text-sm text-error-foreground">{children}</p>;
}
