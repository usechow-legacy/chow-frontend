import Dialog from "../core/dialog";

type Props = {
  url: string;
};

export default function InviteDialog({ url }: Props) {
  return (
    <Dialog url={url} title="Invita nuovi membri">
      ciao
    </Dialog>
  );
}
