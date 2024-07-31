import { type ClassValue, clsx } from "clsx";
import slugify from "slugify";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiUrl(path: string): string {
  return `${process.env.API_URL}/v1${path}`;
}

export function getValueSlug(value: string): string {
  if (!value || value === "") {
    return "";
  }

  return slugify(value.replace(" ", "_"), {
    lower: true,
    remove: /[^a-z0-9_]/g,
    trim: true,
  });
}
