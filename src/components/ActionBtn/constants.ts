export const ACTION_BTN_VARIANT = {
  PRIMARY: "primary",
  SECONDARY: "secondary",
  CANCEL: "cancel",
} as const;

type ActionBtnObj = typeof ACTION_BTN_VARIANT;

type ActionBtnKeys = keyof ActionBtnObj;

export type ActionBtnVariant = ActionBtnObj[ActionBtnKeys];
