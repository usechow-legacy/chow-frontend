import {
  CalendarIcon,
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

export const fieldData: { [key: number]: { label: string; getIcon: () => React.ReactNode } } = {
  [FieldType.TEXT]: { label: "Text", getIcon: () => <TextIcon /> },
  [FieldType.FORMATTED_TEXT]: { label: "Formatted Text", getIcon: () => <TextAlignLeftIcon /> },
  [FieldType.EMAIL]: { label: "Email", getIcon: () => <EnvelopeOpenIcon /> },
  [FieldType.HIDDEN_TEXT]: { label: "Hidden Text", getIcon: () => <LockClosedIcon /> },
  [FieldType.NUMBER]: { label: "Number", getIcon: () => <FontRomanIcon /> },
  [FieldType.DATE]: { label: "Date", getIcon: () => <CalendarIcon /> },
  [FieldType.MEDIA]: { label: "Media", getIcon: () => <ImageIcon /> },
  [FieldType.RELATION]: { label: "Relation", getIcon: () => <WidthIcon /> },
  [FieldType.DECIMAL_NUMBER]: { label: "Decimal Number", getIcon: () => <FontRomanIcon /> },
};
