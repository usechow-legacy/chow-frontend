"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function ModelTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams<{ project: string }>();

  const [selectedTab, setSelectedTab] = useState(
    pathname.includes(`/${params.project}/models/editor`) ? "editor" : "content"
  );

  return (
    <Tabs
      defaultValue="account"
      className="w-64"
      value={selectedTab}
      onValueChange={(value) => {
        setSelectedTab(value);

        if (value === "editor") {
          router.push(`/${params.project}/models/editor`);
        } else {
          router.push(`/${params.project}/models`);
        }
      }}
    >
      <TabsList className="w-full">
        <TabsTrigger value="content" className="w-full">
          Content
        </TabsTrigger>
        <TabsTrigger value="editor" className="w-full">
          Editor
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
