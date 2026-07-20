export type ToastTone = "success" | "error" | "info";

export type ToastDetail = { message: string; tone: ToastTone };

/** Fire a global toast. Rendered by <Toaster /> mounted in the layout. */
export function showToast(message: string, tone: ToastTone = "success"): void {
  window.dispatchEvent(
    new CustomEvent<ToastDetail>("app:toast", { detail: { message, tone } }),
  );
}
