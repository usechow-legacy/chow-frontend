import { useLocation } from "@remix-run/react";
import EditorChipButton from "./chipButton";
import useProjectState from "~/store/project.store";
import { useEffect, useState } from "react";

export default function EditorChip() {
  const location = useLocation();
  const activeProject = useProjectState((state) => state.activeProject);
  const [slug, setSlug] = useState<string | undefined>();

  useEffect(() => {
    setSlug(location.pathname.split("/")[5]);
  }, [location.pathname]);

  return (
    <div className="flex flex-row w-full p-1 space-x-1 rounded bg-gray-94">
      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/models/editor${
          slug ? `/${slug}` : ""
        }`}
        text="Editor"
        active={true}
      />
      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/models/content${
          slug ? `/${slug}` : ""
        }`}
        text="Content"
        active={false}
      />
    </div>
  );
}
