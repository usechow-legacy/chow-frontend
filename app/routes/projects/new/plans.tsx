import { Form } from "@remix-run/react";
import { IoArrowBack, IoImageOutline } from "react-icons/io5";
import Stepper from "~/components/projects/create/stepper";
import { Button } from "~/components/ui";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";

export default function CreateProject() {
    return (
        <div className="flex flex-col items-center justify-center h-full pb-4">
            <div className="flex flex-col items-center space-y-12">
                <Stepper
                    steps={[
                        { number: 1, title: "Informazioni", active: true },
                        { number: 2, title: "Scegli il piano", active: true },
                        { number: 3, title: "Checkout", active: false },
                    ]}
                />
                <span className="w-[606px] h-[48px] font-sans font-semibold normal text-[32px] leading-[48px] flex-none order-0 grow-0">
                    Seleziona un piano per il tuo progetto
                </span>
                <div className="w-[886px] h-[440px] flex flex-row justify-center items-center p-0 flex-none order-1 grow-0">
                    <div className="relative w-[290px] h-[416px] p-[32px] flex flex-col items-start gap-[24px] border border-solid border-gray-94 rounded-sm flex-none order-0 grow-0">
                        <div className="relative w-[226px] h-[64px] flex-none order-0 grow-0">
                            <span className="absolute w-[89px] h-[30px] font-sans left-0 top-0 normal font-semibold text-[20px] leading-[30px]">
                                Personal
                            </span>
                            <span className="absolute w-[226px] h-[24px] left-0 top-[32px] font-sans normal font-normal text-[16px] leading-6 text-gray-40">
                                Perfetto per fare delle prove
                            </span>
                        </div>
                        <div className="relative flex flex-col items-start p-0 gap-[16px] w-[226px] h-[192px] flex-none order-1 grow-0">
                            <div className="flex flex-row items-end p-0 gap-[8px] w-[158px] h-[32px] flex-none order-0 grow-0">
                                <span className="w-[70px] h-[32px] font-sans normal font-semibold leading-[32px] text-[32px] flex-none order-0 grow-0">
                                    Free
                                </span>
                                <span className="w-[80px] h-[21px] font-sans normal font-normal text-[14px] leading-[21px] text-gray-40 flex-none order-1 grow-0">
                                    Per sempre
                                </span>
                            </div>
                            <div className="flex flex-col items-start p-0 gap-[16px] w-[226px] h-[144px] flex-none order-1 grow-0">
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    3 Admin
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    5 Modelli
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    100 documenti
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    1 GB di spazio
                                </span>
                            </div>
                        </div>
                        <div className="w-[226px] h-[48px] gap-[8px] flex flex-row justify-center items-center pt-[24px] flex-none order-2 self-stretch grow-0">
                            <Button type="submit">Seleziona</Button>
                        </div>
                    </div>

                    <div className="relative flex flex-col items-start p-[32px] w-[306px] h-[440px] rounded-sm bg-lime flex-none order-1 grow-0">
                        <div className="relative w-[226px] h-[64px] flex-none order-0 grow-0">
                            <span className="absolute w-[125px] h-[30px] left-0 top-0 font-sans normal font-semibold text-[20px] leading-[30px]">
                                Professional
                            </span>
                            <span className="absolute w-[226px] h-[30px] left-0 top-[34px] font-sans normal font-normal text-[16px] leading-[24px]">
                                Perfetto per fare delle prove
                            </span>
                        </div>
                        <div className="mt-[32px] w-[226px] h-[200px] flex flex-col flex-start items-start p-0 gap-[24px] flex-none order-1 grow-0">
                            <div className="relative flex flex-row flex-end p-0 gap-[8px] w-[119px] h-[32px] flex-none order-0 grow-0">
                                <span className="w-[65px] h-[32px] font-sans normal font-semibold text-[32px] leading-[32px] flex-none order-0 grow-0">
                                    €39
                                </span>
                                <span className="absolute w-[46px] h-[21px] top-[11px] left-[73px] font-sans normal font-normal text-[14px] leading-[21px] flex-none order-1 grow-0">
                                    /mese
                                </span>
                            </div>
                            <div className="flex flex-col items-start p-0 gap-[16px] w-[226px] h-[144px] flex-none order-1 grow-0">
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] flex-none order-0 grow-0">
                                    5 Admin
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] flex-none order-0 grow-0">
                                    100 Modelli
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] flex-none order-0 grow-0">
                                    Documenti illimitati
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] flex-none order-0 grow-0">
                                    10 GB di spazio
                                </span>
                            </div>
                        </div>
                        <div className="mt-[32px] w-[226px] h-[48px] gap-[8px] flex flex-row justify-center items-center pt-[24px] flex-none order-2 self-stretch grow-0">
                            <Button type="submit">Seleziona</Button>
                        </div>
                    </div>

                    <div className="relative w-[290px] h-[416px] p-[32px] flex flex-col items-start gap-[24px] border border-solid border-gray-94 rounded-sm flex-none order-2 grow-0">
                        <div className="relative w-[226px] h-[64px] flex-none order-0 grow-0">
                            <span className="absolute w-[89px] h-[30px] font-sans left-0 top-0 normal font-semibold text-[20px] leading-[30px]">
                                Team
                            </span>
                            <span className="absolute w-[226px] h-[24px] left-0 top-[32px] font-sans normal font-normal text-[16px] leading-6 text-gray-40">
                                Perfetto per fare delle prove
                            </span>
                        </div>
                        <div className="relative flex flex-col items-start p-0 gap-[16px] w-[226px] h-[192px] flex-none order-1 grow-0">
                            <div className="flex flex-row items-end p-0 gap-[8px] w-[158px] h-[32px] flex-none order-0 grow-0">
                                <span className="w-[70px] h-[32px] font-sans normal font-semibold leading-[32px] text-[32px] flex-none order-0 grow-0">
                                    €99
                                </span>
                                <span className="w-[80px] h-[21px] font-sans normal font-normal text-[14px] leading-[21px] text-gray-40 flex-none order-1 grow-0">
                                    /al mese
                                </span>
                            </div>
                            <div className="flex flex-col items-start p-0 gap-[16px] w-[226px] h-[144px] flex-none order-1 grow-0">
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    15+ Admin
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    Modelli illimitati
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    Documenti illimitati
                                </span>
                                <span className="h-[24px] font-sans normal font-normal text-[16px] leading-[24px] text-gray-40 flex-none order-0 grow-0">
                                    200 GB di spazio
                                </span>
                            </div>
                        </div>
                        <div className="w-[226px] h-[48px] gap-[8px] flex flex-row justify-center items-center pt-[24px] flex-none order-2 self-stretch grow-0">
                            <Button type="submit">Seleziona</Button>
                        </div>
                    </div>
                </div>
                <a
                    href={routes.projects.new}
                    className="flex flex-row items-center justify-center space-x-2 text-normal transition-colors text-gray-40 hover:text-black order-1 grow-0"
                >
                    <IoArrowBack />
                    <p>Torna indietro</p>
                </a>
            </div>
        </div>
    );
}
