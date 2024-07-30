import { Button } from "@/components/ui/button";
import { columns, Payment } from "./components/columns";
import { DataTable } from "./components/data-table";
import { CardStackIcon, LayoutIcon, MixerHorizontalIcon, Pencil1Icon, PlusIcon } from "@radix-ui/react-icons";
import { Separator } from "@/components/ui/separator";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      title: "First Article",
      description: "First article content goes here.",
      content: "<p>This is the first article content.</p>",
      authors: ["John Doe", "Jane Smith"],
      image: "https://example.com/image1.jpg",
    },
    {
      id: "728ed52e",
      title: "First Article",
      description: "First article content goes here.",
      content: "<p>This is the first article content.</p>",
      authors: ["John Doe", "Jane Smith"],
      image: "https://example.com/image1.jpg",
    },
  ];
}

export default async function Page() {
  const data = await getData();

  return (
    <div className="w-full h-full py-4 space-y-4">
      <div className="flex flex-row items-center justify-between h-8 px-4">
        <h2 className="font-medium">Articles</h2>

        <div className="flex flex-row h-full">
          <div className="flex flex-row space-x-2 text-gray-700">
            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <LayoutIcon className="size-3.5" /> <span>Columns</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <CardStackIcon className="size-3.5" /> <span>Import/Export</span>
            </Button>
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <Button size="sm" variant="outline" className="flex flex-row space-x-1.5">
              <Pencil1Icon className="size-3.5" /> <span>Edit Model</span>
            </Button>

            <Button size="sm" className="flex flex-row space-x-1.5">
              <PlusIcon className="size-3.5" /> <span>New Item</span>
            </Button>
          </div>
        </div>
      </div>

      <div>
        <Separator orientation="horizontal" />
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
