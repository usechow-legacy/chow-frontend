import { Link, useNavigate, useSearchParams } from "@remix-run/react";
import type { ProjectType } from "~/interfaces/projects.type";
import { routes } from "~/constants";
import { HiPlus } from "react-icons/hi2";
import Actions from "~/constants/actions.constants";

type Props = {
  project: ProjectType;
};

export default function ProjectCard({ project }: Props) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  return (
    <Link
      to={`${routes.projects.index}/${project.physicalName}/models/content`}
    >
      <div className="flex flex-col p-4 space-y-4 transition-colors bg-white border rounded-lg border-gray-94 hover:bg-gray-94 hover:bg-opacity-50">
        <div className="w-full">
          <img
            src={project.logo.path}
            alt={project.logicalName}
            className="h-10"
          />
        </div>
        <div className="flex flex-col space-y-3">
          <div className="flex flex-row space-x-3 align-end">
            <h3 className="font-semibold leading-none text-black">
              {project.logicalName}
            </h3>
            <span className="text-sm font-semibold text-gray-84">
              #{project.physicalName}
            </span>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div className="px-2 py-1 font-medium rounded-sm bg-primary w-min">
              <p className="text-xs text-black">Professional</p>
            </div>
            <div className="flex flex-row items-center space-x-2">
              <button
                className="p-2 border border-black rounded-lg hover:bg-black hover:bg-opacity-5 border-opacity-5"
                onClick={(event) => {
                  event.preventDefault();
                  searchParams.append(
                    Actions.READ_INVITES,
                    project.physicalName
                  );
                  navigate(`?${searchParams.toString()}`);
                }}
              >
                <HiPlus />
              </button>
              <div className="flex flex-row -space-x-2.5">
                {project.admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="flex items-center justify-center w-10 h-10 text-sm rounded-full bg-gray-94"
                  >
                    {admin.firstname.charAt(0)}
                    {admin.lastname.charAt(0)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
