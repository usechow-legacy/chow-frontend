import {
  CalendarIcon,
  CheckboxIcon,
  EnvelopeOpenIcon,
  FontRomanIcon,
  ImageIcon,
  LockClosedIcon,
  TextAlignLeftIcon,
  TextIcon,
  WidthIcon,
} from "@radix-ui/react-icons";

export enum FieldType {
  TEXT = 0,
  RICH_TEXT = 1,
  EMAIL = 2,
  HIDDEN_TEXT = 3,
  NUMBER = 4,
  DATE = 5,
  MEDIA = 6,
  RELATION = 7,
  DECIMAL_NUMBER = 8,
  BOOLEAN = 9,
}

export const fieldData: {
  [key: number]: { id: FieldType; label: string; getIcon: (className?: string) => React.ReactNode };
} = {
  [FieldType.TEXT]: { id: FieldType.TEXT, label: "Text", getIcon: (className) => <TextIcon className={className} /> },
  [FieldType.RICH_TEXT]: {
    id: FieldType.RICH_TEXT,
    label: "Rich Text",
    getIcon: (className) => <TextAlignLeftIcon className={className} />,
  },
  [FieldType.EMAIL]: {
    id: FieldType.EMAIL,
    label: "Email",
    getIcon: (className) => <EnvelopeOpenIcon className={className} />,
  },
  [FieldType.HIDDEN_TEXT]: {
    id: FieldType.HIDDEN_TEXT,
    label: "Hidden Text",
    getIcon: (className) => <LockClosedIcon className={className} />,
  },
  [FieldType.NUMBER]: {
    id: FieldType.NUMBER,
    label: "Number",
    getIcon: (className) => <FontRomanIcon className={className} />,
  },
  [FieldType.DATE]: {
    id: FieldType.DATE,
    label: "Date",
    getIcon: (className) => <CalendarIcon className={className} />,
  },
  [FieldType.MEDIA]: {
    id: FieldType.MEDIA,
    label: "Media",
    getIcon: (className) => <ImageIcon className={className} />,
  },
  [FieldType.RELATION]: {
    id: FieldType.RELATION,
    label: "Relation",
    getIcon: (className) => <WidthIcon className={className} />,
  },
  [FieldType.BOOLEAN]: {
    id: FieldType.BOOLEAN,
    label: "Boolean",
    getIcon: (className) => <CheckboxIcon className={className} />,
  },
};
