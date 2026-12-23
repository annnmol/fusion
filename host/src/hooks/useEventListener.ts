import { useEffect, useEffectEvent } from 'react'
import { listenToEvent } from '../events'

export function useEventListener<Detail>(
  name: string,
  callback: (detail: Detail) => void,
  enabled = true,
) {
  const onEvent = useEffectEvent(callback)

  useEffect(() => {
    if (!enabled) return

    return listenToEvent<Detail>(name, (detail) => onEvent(detail))
  }, [enabled, name])
}
