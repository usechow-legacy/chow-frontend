import { IoAdd } from "react-icons/io5";

type Props = {
  project: {
    id: string;
    physicalName: string;
    logicalName: string;
    admins: Array<{
      id: string;
      firstname: string;
      lastname: string;
      propic: string;
    }>;
  };
};

export default function ProjectCard({ project }: Props) {
  return (
    <div className="flex flex-col p-4 space-y-4 rounded-sm shadow-default">
      <img
        src="/assets/brands/huawei_logo.png"
        alt="huawei"
        className="h-10 w-min"
      />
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
            <IoAdd />
            <div className="flex flex-row -space-x-2.5">
              <img
                src="/assets/propics/propic_1.png"
                alt="User 1"
                className="w-10 h-10 rounded-full"
              />
              <img
                src="/assets/propics/propic_2.png"
                alt="User 2"
                className="w-10 h-10 rounded-full"
              />
              <img
                src="/assets/propics/propic_3.png"
                alt="User 3"
                className="w-10 h-10 rounded-full"
              />
              <img
                src="/assets/propics/propic_4.png"
                alt="User 4"
                className="w-10 h-10 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
