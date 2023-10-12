import React from "react";
import Dialog from "~/components/core/dialog";
import Input from "../core/input";
import { FieldTypes, getFieldType } from "~/data/fields.data";
import Button from "../core/button";
import { HiPlus } from "react-icons/hi2";
import { useNavigate, useSearchParams } from "@remix-run/react";
import Actions from "~/constants/actions.constants";

interface Props {
  title: string;
}

const PageDialog: React.FC<Props> = ({ title }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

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
            <div className="flex flex-row items-center hover:bg-gray-94 cursor-pointer rounded-lg pr-2">
              <div className="flex flex-row space-x-4 w-full">
                <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                  {getFieldType({ type: FieldTypes.TEXT }).icon}
                </div>

                <div className="flex flex-row items-center">
                  <div className="flex flex-row items-baseline space-x-2">
                    <h2 className="text-black">Titolo</h2>
                    <h4 className="text-sm text-gray-84">#titolo</h4>
                  </div>
                </div>
              </div>

              <div>
                <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap">
                  {getFieldType({ type: FieldTypes.TEXT }).label}
                </p>
              </div>
            </div>

            <div className="flex flex-row items-center">
              <div className="flex flex-row space-x-4 w-full">
                <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                  {getFieldType({ type: FieldTypes.TEXT }).icon}
                </div>

                <div className="flex flex-row items-center">
                  <div className="flex flex-row items-baseline space-x-2">
                    <h2 className="text-black">Titolo</h2>
                    <h4 className="text-sm text-gray-84">#titolo</h4>
                  </div>
                </div>
              </div>

              <div>
                <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap">
                  {getFieldType({ type: FieldTypes.TEXT }).label}
                </p>
              </div>
            </div>

            <div className="flex flex-row items-center">
              <div className="flex flex-row space-x-4 w-full">
                <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                  {getFieldType({ type: FieldTypes.TEXT }).icon}
                </div>

                <div className="flex flex-row items-center">
                  <div className="flex flex-row items-baseline space-x-2">
                    <h2 className="text-black">Titolo</h2>
                    <h4 className="text-sm text-gray-84">#titolo</h4>
                  </div>
                </div>
              </div>

              <div>
                <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap">
                  {getFieldType({ type: FieldTypes.TEXT }).label}
                </p>
              </div>
            </div>
            <div className="flex flex-row items-center">
              <div className="flex flex-row space-x-4 w-full">
                <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
                  {getFieldType({ type: FieldTypes.TEXT }).icon}
                </div>

                <div className="flex flex-row items-center">
                  <div className="flex flex-row items-baseline space-x-2">
                    <h2 className="text-black">Titolo</h2>
                    <h4 className="text-sm text-gray-84">#titolo</h4>
                  </div>
                </div>
              </div>

              <div>
                <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap">
                  {getFieldType({ type: FieldTypes.TEXT }).label}
                </p>
              </div>
            </div>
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
