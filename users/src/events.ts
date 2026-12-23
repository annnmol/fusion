export function sendEvent<Detail>(name: string, detail?: Detail) {
  window.dispatchEvent(new CustomEvent(name, { detail }))
}

export function listenToEvent<Detail>(name: string, callback: (detail: Detail) => void) {
  const listener = (event: Event) => {
    if (event instanceof CustomEvent) callback(event.detail)
  }

  window.addEventListener(name, listener)
  return () => window.removeEventListener(name, listener)
}
