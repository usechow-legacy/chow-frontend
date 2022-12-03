import type { LoaderFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { IoSettingsOutline } from "react-icons/io5";
import Field from "~/components/models/editor/field";
import { Button } from "~/components/ui";

type LoaderType = {
  slug: string;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const slug = params.slug as string;

  return json<LoaderType>({ slug });
};

export default function Model() {
  const { slug } = useLoaderData<LoaderType>();

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94">
        <div className="flex flex-col space-y-3">
          <h3 className="font-semibold leading-none text-black">Articoli</h3>
          <p className="text-black text-opacity-70">
            Tabella degli articoli presenti all'interno del blog.
          </p>
        </div>
        <div className="flex flex-row space-x-4">
          <Button>Modifica</Button>
          <Button>Aggiungi un campo</Button>
        </div>
      </div>
      <div className="w-full h-full px-8 py-6 space-y-2">
        <Field
          logicalName="Titolo"
          physicalName="title"
          description="Titolo dell'articolo"
        />
        <Field
          logicalName="Autore"
          physicalName="author"
          description="Titolo dell'autore"
        />
        <Field
          logicalName="Descrizione"
          physicalName="description"
          description="Titolo della descrizione"
        />
        <Field
          logicalName="Contenuto"
          physicalName="content"
          description="Titolo del contenuto"
        />
      </div>
    </div>
  );
}
