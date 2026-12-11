import type { FieldProps } from "sanity";

/** Renders the input directly, without a nested language label. */
export function plainField(props: FieldProps) {
  return props.children;
}
