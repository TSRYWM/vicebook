export const TOAST_EVENT = 'vicebook:toast'

export function notify(message: string) {
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }))
}
