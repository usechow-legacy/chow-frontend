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

export const enum FieldTypes {
  TEXT = 0,
  FORMATTED_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
  DECIMAL_NUMBER = 8,
  BOOLEAN = 9,
}

export const getFieldType = ({
  type,
  size = 16,
}: {
  type: number;
  size?: number;
}) => {
  switch (type) {
    case FieldTypes.TEXT:
      return {
        id: FieldTypes.TEXT,
        label: "Testo semplice",
        icon: <HiOutlineDocumentText size={size} />,
      };
    case FieldTypes.FORMATTED_TEXT:
      return {
        id: FieldTypes.FORMATTED_TEXT,
        label: "Testo formattato",
        icon: <HiOutlineBars3BottomLeft size={size} />,
      };
    case FieldTypes.EMAIL:
      return {
        id: FieldTypes.EMAIL,
        label: "Indirizzo email",
        icon: <HiOutlineAtSymbol size={size} />,
      };
    case FieldTypes.HIDDEN_TEXT:
      return {
        id: FieldTypes.HIDDEN_TEXT,
        label: "Testo nascosto",
        icon: <HiOutlineLockClosed size={size} />,
      };
    case FieldTypes.NUMBER:
      return {
        id: FieldTypes.NUMBER,
        label: "Numero",
        icon: <HiOutlineCalculator size={size} />,
      };
    case FieldTypes.DECIMAL_NUMBER:
      return {
        id: FieldTypes.DECIMAL_NUMBER,
        label: "Numero decimale",
        icon: <HiOutlineCalculator size={size} />,
      };
    case FieldTypes.DATE:
      return {
        id: FieldTypes.DATE,
        label: "Data",
        icon: <HiOutlineCalendar size={size} />,
      };
    case FieldTypes.MEDIA:
      return {
        id: FieldTypes.MEDIA,
        label: "Media",
        icon: <HiOutlinePhoto size={size} />,
      };
    case FieldTypes.RELATION:
      return {
        id: FieldTypes.RELATION,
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
    getFieldType({ type: FieldTypes.TEXT, size }),
    getFieldType({ type: FieldTypes.FORMATTED_TEXT, size }),
    getFieldType({ type: FieldTypes.EMAIL, size }),
    getFieldType({ type: FieldTypes.HIDDEN_TEXT, size }),
    getFieldType({ type: FieldTypes.NUMBER, size }),
    getFieldType({ type: FieldTypes.DATE, size }),
    getFieldType({ type: FieldTypes.MEDIA, size }),
    getFieldType({ type: FieldTypes.RELATION, size }),
  ];
};
