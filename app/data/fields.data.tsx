import {
  HiExclamationTriangle,
  HiOutlineArrowsRightLeft,
  HiOutlineAtSymbol,
  HiOutlineBars3BottomLeft,
  HiOutlineCalculator,
  HiOutlineCalendar,
  HiOutlineDocumentText,
  HiOutlineLockClosed,
  HiOutlinePhoto,
} from "react-icons/hi2";

export const getFieldType = ({
  type,
  size = 16,
}: {
  type: number;
  size?: number;
}) => {
  switch (type) {
    case 0:
      return {
        id: 0,
        label: "Testo semplice",
        icon: <HiOutlineDocumentText size={size} />,
      };
    case 1:
      return {
        id: 1,
        label: "Testo formattato",
        icon: <HiOutlineBars3BottomLeft size={size} />,
      };
    case 2:
      return {
        id: 2,
        label: "Indirizzo email",
        icon: <HiOutlineAtSymbol size={size} />,
      };
    case 3:
      return {
        id: 3,
        label: "Testo nascosto",
        icon: <HiOutlineLockClosed size={size} />,
      };
    case 4:
      return {
        id: 4,
        label: "Numero",
        icon: <HiOutlineCalculator size={size} />,
      };
    case 5:
      return { id: 5, label: "Data", icon: <HiOutlineCalendar size={size} /> };
    case 6:
      return { id: 6, label: "Media", icon: <HiOutlinePhoto size={size} /> };
    case 7:
      return {
        id: 7,
        label: "Relazione",
        icon: <HiOutlineArrowsRightLeft size={size} />,
      };

    default:
      return {
        id: -1,
        label: "Field type not found",
        icon: <HiExclamationTriangle size={32} />,
      };
  }
};

export const getAllFieldTypes = ({ size = 16 }: { size: number }) => {
  return [
    getFieldType({ type: 0, size }),
    getFieldType({ type: 1, size }),
    getFieldType({ type: 2, size }),
    getFieldType({ type: 3, size }),
    getFieldType({ type: 4, size }),
    getFieldType({ type: 5, size }),
    getFieldType({ type: 6, size }),
    getFieldType({ type: 7, size }),
  ];
};

export const enum FieldTypes {
  TEXT = 0,
  FORMATTED_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
}
