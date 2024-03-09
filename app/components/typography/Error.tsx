type Props = {
  children: React.ReactNode;
};

export default function Error({ children }: Props) {
  return <p className="text-sm text-error-foreground [&:not(:first-child)]:mt-2">{children}</p>;
}
