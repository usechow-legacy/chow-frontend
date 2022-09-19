import { Form } from "@remix-run/react";
import Stepper from "~/components/projects/create/stepper";
import { Button } from "~/components/ui";

export default function CreateProject() {
    return (
        <div className="flex flex-col items-center justify-center h-full pb-4">
            <div className="flex flex-col items-center space-y-12">
                <Stepper
                    steps={[
                        { number: 1, title: "Informazioni", active: true },
                        { number: 2, title: "Scegli il piano", active: true },
                        { number: 3, title: "Checkout", active: true },
                    ]}
                />
                <div className="flex flex-row flex-start p-0 gap-[48px] w-[816px] h-[318px] flex-none order-1 grow-0">
                    <div className="flex flex-col flex-start p-0 gap-[24px] w-[512px] h-[318px] flex-none order-0 grow-0">
                        <div className="flex flex-col flex-start p-0 gap-[10px] w-[151px] h-[24px] flex-none order-0 grow-0">
                            <span className="w-[151px] h-[24px] font-sans normal font-semibold text-[16px] leading-[24px] flex-none order-0 grow-0">
                                Informazioni carta
                            </span>
                        </div>
                        <Form method="post">
                            <div className="flex flex-col items-start flex-start p-0 gap-[8px] flex-none order-1 grow-0">
                                <span className="w-[141px] h-[18px] font-sans normal font-semibold text-[12px] text-gray-40 leading-[18px] flex-none order-0 grow-0">
                                    Intestatario della carta
                                </span>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    className="flex flex-row items-center p-[12px] gap-[8px] bg-gray-94 rounded-sm flex-none order-1 self-stretch grow-0"
                                    placeholder="Mario Rossi"
                                />
                            </div>
                            <div className="flex mt-[24px] flex-col items-start flex-start p-0 gap-[8px] flex-none order-2 grow-0">
                                <span className="w-[141px] h-[18px] font-sans normal font-semibold text-[12px] text-gray-40 leading-[18px] flex-none order-0 grow-0">
                                    Numero della carta
                                </span>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    id="cardNumber"
                                    className="flex flex-row items-center p-[12px] gap-[8px] bg-gray-94 rounded-sm flex-none order-1 self-stretch grow-0"
                                    placeholder="1234 - 5678 - 9012 - 3456"
                                />
                            </div>
                            <div className="flex mt-[24px] flex-row flex-start p-0 gap-[16px] w-[512px] h-[74px] flex-none order-3 self-stretch grow-0">
                                <div className="flex flex-col items-start flex-start p-0 gap-[8px] w-[248px] h-[74px] flex-none order-0 grow-1">
                                    <span className="w-[107px] h-[18px] font-sans normal font-semibold text-[12px] leading-[18px] text-gray-40 flex-none order-0 grpw-0">
                                        Data di scadenza
                                    </span>
                                    <input
                                        type="text"
                                        name="expireNumber"
                                        id="expireNumber"
                                        className="flex flex-row items-center p-[12px] gap-[8px] w-[248px] h-[48px] bg-gray-94 rounded-sm flex-none order-1 self-stretch grow-0"
                                        placeholder="MM/AA"
                                    />
                                </div>
                                <div className="flex flex-col items-start flex-start p-0 gap-[8px] w-[248px] h-[74px] flex-none order-1 grow-1">
                                    <span className="w-[107px] h-[18px] font-sans normal font-semibold text-[12px] leading-[18px] text-gray-40 flex-none order-0 grpw-0">
                                        CVV
                                    </span>
                                    <input
                                        type="text"
                                        name="cvv"
                                        id="cvv"
                                        className="flex flex-row items-center p-[12px] gap-[8px] w-[248px] h-[48px] bg-gray-94 rounded-sm flex-none order-1 self-stretch grow-0"
                                        placeholder="123"
                                    />
                                </div>
                            </div>
                        </Form>
                    </div>
                    <div className="flex flex-col items-start p-0 gap-[24px] w-[256px] h-[281px] flex-none order-1 grow-0">
                        <span className="w-[167px] h-[24px] font-sans normal font-semibold text-[16px] leading-[24px] flex-none order-0 grow-0">
                            Piano
                        </span>
                        <div className="flex flex-col flex-start p-0 w-[256px] h-[161px] border border-gray-94 rounded-sm flex-none order-1 self-stretch grow-0">
                            <Form method="post">
                                <div className="flex flex-col items-start p-[12px] gap-[16px] w-[256px] h-[80px] rounded-sm flex-none order-0 grow-0">
                                    <div className="flex flex-row items-start p-0 gap-[16px] flex-none order-0 grow-0">
                                        <input
                                            type="radio"
                                            name="monthly"
                                            id="monthly"
                                            className="checked:success"
                                            placeholder=""
                                        />
                                        <span className="w-auto h-[16px] font-sans normal font-normal text-[14px] leading-[16px] flex-none order-1 grow-0">
                                            Pagamento
                                            <span className="ml-[5px] w-auto h-[16px] font-sans normal font-semibold text-[14px] leading-[16px] flex-none order-2 grow-0">
                                                mensile
                                            </span>
                                        </span>
                                    </div>
                                    <div className="flex flex-row items-end pl-[32px] gap-[8px] w-[167px] h-[24px] flex-none order-1 grow-0">
                                        <span className="w-[49px] h-[24px] font-sans normal font-semibold text-[24px] leading-[24px] flex-none order-0 grow-0">
                                            €39
                                        </span>
                                        <span className="w-[46px] h-[21px] font-sans normal font-normal text-[14px] text-gray-40 leading-[21px] flex-none order-1 grow-0">
                                            /mese
                                        </span>
                                    </div>
                                </div>
                                <div className="w-[256px] h-[1px] flex-none self-stretch order-1 grow-0"></div>
                                <div className="flex flex-col items-start p-[12px] gap-[16px] w-[256px] h-[80px] rounded-sm flex-none order-2 grow-0">
                                    <div className="flex flex-row items-start p-0 gap-[16px] flex-none order-0 grow-0">
                                        <input
                                            type="radio"
                                            name="yearly"
                                            id="yearly"
                                            className="checked:success"
                                            placeholder=""
                                        />
                                        <span className="w-auto h-[16px] font-sans normal font-normal text-[14px] leading-[16px] flex-none order-1 grow-0">
                                            Pagamento
                                            <span className="ml-[5px] w-auto h-[16px] font-sans normal font-semibold text-[14px] leading-[16px] flex-none order-2 grow-0">
                                                annuale
                                            </span>
                                        </span>
                                    </div>
                                    <div className="flex flex-row items-end pl-[32px] gap-[8px] w-[167px] h-[24px] flex-none order-1 grow-0">
                                        <span className="w-[49px] h-[24px] font-sans normal font-semibold text-[24px] leading-[24px] flex-none order-0 grow-0">
                                            €429
                                        </span>
                                        <span className="w-[46px] h-[21px] font-sans normal font-normal text-[14px] text-gray-40 leading-[21px] flex-none order-1 grow-0">
                                            /anno
                                        </span>
                                    </div>
                                </div>
                            </Form>
                            <div className="flex flex-row justify-center items-center mt-[24px] gap-[8px] w-[256px] h-[48px] flex-none self-stretch order-2 grow-0">
                                <Button>Conferma ordine</Button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-row justify-center items-center p-0 gap-[12px] w-[140px] h-[24px] flex-none order-2 grow-0">
                    <span className="w-[112px] h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-1 grow-0">
                        Torna indietro
                    </span>
                </div>
            </div>
        </div>
    )
}