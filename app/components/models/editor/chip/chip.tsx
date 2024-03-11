import { useLocation } from "@remix-run/react";
import EditorChipButton from "./chipButton";
import useProjectState from "~/store/project.store";
import { useEffect, useState } from "react";

type Props = {
  type: "models" | "pages";
};

export default function EditorChip({ type }: Props) {
  const location = useLocation();
  const activeProject = useProjectState((state) => state.activeProject);
  const [slug, setSlug] = useState<string | undefined>();

  useEffect(() => {
    setSlug(location.pathname.split("/")[5]);
  }, [location.pathname]);

  return (
    <div className="grid w-full grid-cols-2 p-1 rounded gap-x-1 bg-zinc-100 text-zinc-900 hover:bg-zinc-100/80 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-800/80">
      <EditorChipButton
        to={`/${activeProject?.physicalName}/${type}/content${slug ? `/${slug}` : ""}`}
        text="Content"
        active={false}
      />

      <EditorChipButton
        to={`/${activeProject?.physicalName}/${type}/editor${slug ? `/${slug}` : ""}`}
        text="Editor"
        active={true}
      />
    </div>
  );
}
