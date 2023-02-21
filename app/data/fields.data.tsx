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
      return { id: 0, label: "Testo", icon: <IoText /> };
    case 1:
      return { id: 1, label: "Testo formattato", icon: <IoList /> };
    case 2:
      return { id: 2, label: "Email", icon: <IoAt /> };
    case 3:
      return { id: 3, label: "Password", icon: <IoKey /> };
    case 4:
      return { id: 0, label: "Numero", icon: <IoStatsChart /> };
    case 5:
      return { id: 0, label: "Media", icon: <IoImage /> };
    case 6:
      return { id: 6, label: "Relazione", icon: <IoCodeWorking /> };

    default:
      return { id: -1, label: "Field type not found", icon: <IoHelp /> };
  }
};
