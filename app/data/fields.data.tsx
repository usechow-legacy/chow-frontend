import {
  IoAt,
  IoCodeWorking,
  IoHelp,
  IoImage,
  IoKey,
  IoList,
  IoStatsChart,
  IoText,
} from "react-icons/io5";

export const getFieldType = (type: number) => {
  switch (type) {
    case 0:
      return { id: 0, label: "Testo semplice", icon: <IoText size={32} /> };
    case 1:
      return { id: 1, label: "Testo formattato", icon: <IoList size={32} /> };
    case 2:
      return { id: 2, label: "Indirizzo email", icon: <IoAt size={32} /> };
    case 3:
      return { id: 3, label: "Testo nascosto", icon: <IoKey size={32} /> };
    case 4:
      return { id: 4, label: "Numero", icon: <IoStatsChart size={32} /> };
    case 5:
      return { id: 5, label: "Data", icon: <IoStatsChart size={32} /> };
    case 6:
      return { id: 6, label: "Media", icon: <IoImage size={32} /> };
    case 7:
      return { id: 7, label: "Relazione", icon: <IoCodeWorking size={32} /> };

    default:
      return {
        id: -1,
        label: "Field type not found",
        icon: <IoHelp size={32} />,
      };
  }
};
