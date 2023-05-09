import EditorChipButton from "./chipButton";
import useProjectState from "~/store/project.store";

export default function EditorChip() {
  const activeProject = useProjectState((state) => state.activeProject);

  return (
    <div className="flex flex-row w-full p-1 space-x-1 rounded bg-gray-94">
      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/models/editor`}
        text="Editor"
        active={true}
      />
      <EditorChipButton
        to={`/projects/${activeProject?.physicalName}/models/content`}
        text="Content"
        active={false}
      />
    </div>
  );
}
