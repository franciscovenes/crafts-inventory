export const STATUS_MESSAGE_VARIANT = {
  SUCCESS: "success",
  ERROR: "error",
} as const;

type StatusMessageObj = typeof STATUS_MESSAGE_VARIANT;
type StatusMessageKeys = keyof StatusMessageObj;
export type StatusMessageVariant = StatusMessageObj[StatusMessageKeys];
export type StatusMessageData = {
  type: StatusMessageVariant;
  text: string;
};
