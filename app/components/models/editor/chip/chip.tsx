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
    <div className="grid grid-cols-2 gap-x-1 w-full p-1 rounded bg-gray-94">
      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/${type}/content${
          slug ? `/${slug}` : ""
        }`}
        text="Content"
        active={false}
      />

      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/${type}/editor${
          slug ? `/${slug}` : ""
        }`}
        text="Editor"
        active={true}
      />
    </div>
  );
}
