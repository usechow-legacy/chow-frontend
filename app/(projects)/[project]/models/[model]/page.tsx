import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CardStackIcon, LayoutIcon, MixerHorizontalIcon, Pencil1Icon, PlusIcon } from "@radix-ui/react-icons";
import { columns, Payment } from "./components/columns";
import { DataTable } from "./components/data-table";
import Editor from "./components/editor";
import Content from "./components/content";
import { getModelByPhysicalName } from "@/actions/models.actions";

async function getData(): Promise<Payment[]> {
  return [
    {
      id: "1a2b3c4d",
      title: "Random Article 1",
      description: "Description for article 1.",
      content: "<p>This is the content for article 1.</p>",
      authors: ["Alice Johnson", "Bob Brown"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "2b3c4d5e",
      title: "Random Article 2",
      description: "Description for article 2.",
      content: "<p>This is the content for article 2.</p>",
      authors: ["Charlie Green", "Dana White"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "3c4d5e6f",
      title: "Random Article 3",
      description: "Description for article 3.",
      content: "<p>This is the content for article 3.</p>",
      authors: ["Eve Black", "Frank Gray"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "4d5e6f7g",
      title: "Random Article 4",
      description: "Description for article 4.",
      content: "<p>This is the content for article 4.</p>",
      authors: ["Grace White", "Harry Blue"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "5e6f7g8h",
      title: "Random Article 5",
      description: "Description for article 5.",
      content: "<p>This is the content for article 5.</p>",
      authors: ["Ivy Purple", "Jack Yellow"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "6f7g8h9i",
      title: "Random Article 6",
      description: "Description for article 6.",
      content: "<p>This is the content for article 6.</p>",
      authors: ["Kim Red", "Lee Green"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "7g8h9i0j",
      title: "Random Article 7",
      description: "Description for article 7.",
      content: "<p>This is the content for article 7.</p>",
      authors: ["Mona Black", "Nina White"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "8h9i0j1k",
      title: "Random Article 8",
      description: "Description for article 8.",
      content: "<p>This is the content for article 8.</p>",
      authors: ["Oscar Blue", "Pete Red"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "9i0j1k2l",
      title: "Random Article 9",
      description: "Description for article 9.",
      content: "<p>This is the content for article 9.</p>",
      authors: ["Quinn Yellow", "Rita Green"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "0j1k2l3m",
      title: "Random Article 10",
      description: "Description for article 10.",
      content: "<p>This is the content for article 10.</p>",
      authors: ["Steve Black", "Tina White"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "1k2l3m4n",
      title: "Random Article 11",
      description: "Description for article 11.",
      content: "<p>This is the content for article 11.</p>",
      authors: ["Uma Blue", "Vince Red"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "2l3m4n5o",
      title: "Random Article 12",
      description: "Description for article 12.",
      content: "<p>This is the content for article 12.</p>",
      authors: ["Wendy Green", "Xander Black"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "3m4n5o6p",
      title: "Random Article 13",
      description: "Description for article 13.",
      content: "<p>This is the content for article 13.</p>",
      authors: ["Yara White", "Zack Blue"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "4n5o6p7q",
      title: "Random Article 14",
      description: "Description for article 14.",
      content: "<p>This is the content for article 14.</p>",
      authors: ["Anna Black", "Ben White"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "5o6p7q8r",
      title: "Random Article 15",
      description: "Description for article 15.",
      content: "<p>This is the content for article 15.</p>",
      authors: ["Carl Blue", "Dana Red"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "6p7q8r9s",
      title: "Random Article 16",
      description: "Description for article 16.",
      content: "<p>This is the content for article 16.</p>",
      authors: ["Eva Green", "Frank Black"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "7q8r9s0t",
      title: "Random Article 17",
      description: "Description for article 17.",
      content: "<p>This is the content for article 17.</p>",
      authors: ["Grace White", "Harry Blue"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "8r9s0t1u",
      title: "Random Article 18",
      description: "Description for article 18.",
      content: "<p>This is the content for article 18.</p>",
      authors: ["Ivy Purple", "Jack Yellow"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "9s0t1u2v",
      title: "Random Article 19",
      description: "Description for article 19.",
      content: "<p>This is the content for article 19.</p>",
      authors: ["Kim Red", "Lee Green"],
      image: "https://picsum.photos/400/200?blur",
    },
    {
      id: "0t1u2v3w",
      title: "Random Article 20",
      description: "Description for article 20.",
      content: "<p>This is the content for article 20.</p>",
      authors: ["Mona Black", "Nina White"],
      image: "https://picsum.photos/400/200?blur",
    },
  ];
}

export default async function Page({ params: { project, model } }: { params: { project: string; model: string } }) {
  const data = await getData();
  const body = await getModelByPhysicalName(project, model);

  if (!body || !body.success || !body.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  return (
    <div className="w-full h-full py-4 flex flex-col">
      <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
        <h2 className="font-medium">{body.data.logicalName}</h2>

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
            <Editor model={body.data} />
            <Content />
          </div>
        </div>
      </div>

      <ScrollArea className="w-full flex flex-col flex-1 overflow-hidden border-y border-y-gray-200">
        <DataTable columns={columns} data={data} />
      </ScrollArea>

      <Pagination>
        <PaginationContent className="px-4 pt-4 w-full flex justify-end text-gray-500">
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
