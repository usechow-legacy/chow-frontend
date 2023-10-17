import React, { useEffect } from "react";
import Dialog from "~/components/core/dialog";
import Input from "../core/input";
import { FieldTypes, getFieldType } from "~/data/fields.data";
import Button from "../core/button";
import { HiEllipsisVertical, HiPlus } from "react-icons/hi2";
import { useNavigate, useSearchParams } from "@remix-run/react";
import Actions from "~/constants/actions.constants";
import usePagesState from "~/store/pages.store";

interface Props {
  title: string;
}

const PageDialog: React.FC<Props> = ({ title }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentPage = usePagesState((state) => state.currentPage);

  useEffect(() => {
    console.log(currentPage);
  }, [currentPage]);

  return (
    <Dialog title={title}>
      <div className="space-y-6 pt-4">
        <div className="grid grid-cols-2 gap-8">
          <div className="w-96">
            <Input
              label="Nome"
              placeholder="Nome della pagina"
              type="text"
              value=""
              setValue={function (value: string): void {
                throw new Error("Function not implemented.");
              }}
            />
          </div>

          <div className="w-96">
            <Input
              label="Descrizione"
              placeholder="Descrizione della pagina"
              type="text"
              value=""
              setValue={function (value: string): void {
                throw new Error("Function not implemented.");
              }}
            />
          </div>
        </div>

        <div className="w-full h-px bg-gray-94" />

        <div className="space-y-4">
          <div className="flex flex-row justify-between items-center">
            <h3 className="font-semibold leading-none text-black">
              I tuoi campi
            </h3>

            <button
              type="button"
              className="flex flex-row items-center space-x-2 text-gray-40 hover:text-black transition-colors duration-300"
              onClick={() => {
                searchParams.delete(Actions.EDIT_PAGE);
                searchParams.append("action", Actions.SELECT_FIELD_TYPE);
                searchParams.append("type", "pages");
                searchParams.append("page_id", "1");
                navigate(`?${searchParams.toString()}`);
              }}
            >
              <HiPlus />
              <p className="text-xs">Aggiungi un campo</p>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {currentPage?.fields?.map((field) => (
              <div
                key={field.id}
                className="flex flex-row items-center rounded-lg"
              >
                <div className="flex flex-row -space-x-4 text-gray-40">
                  <HiEllipsisVertical size={20} />
                  <HiEllipsisVertical size={20} />
                </div>

                <div className="hover:bg-gray-94 cursor-pointer flex flex-row w-full items-center rounded-lg transition-colors duration-200 pr-2">
                  <div className="flex flex-row space-x-4 w-full">
                    <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                      {getFieldType({ type: field.type }).icon}
                    </div>

                    <div className="flex flex-row items-center">
                      <div className="flex flex-row items-baseline space-x-2">
                        <h2 className="text-black">{field.logical_name}</h2>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap">
                      {getFieldType({ type: field.type }).label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <Button
            variant="secondary"
            type="button"
            onClick={() => console.log("Annulla")}
          >
            Annulla
          </Button>

          <Button type="submit" name="action" loading={false}>
            Salva
          </Button>
        </div>
      </div>
    </Dialog>
  );
};

export default PageDialog;
