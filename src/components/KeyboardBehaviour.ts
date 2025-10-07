import { Keyboard, KeyboardAvoidingViewProps, Platform } from 'react-native'
import { useEffect, useState } from 'react'

export function useBehavior() {
  const defaultValue: KeyboardAvoidingViewProps['behavior'] = Platform.OS === 'ios' ? 'height' : 'padding'

  const [behaviour, setBehaviour] = useState<KeyboardAvoidingViewProps['behavior']>(defaultValue)

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () => {
      setBehaviour(defaultValue)
    })
    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      setBehaviour(undefined)
    })

    return () => {
      showListener.remove()
      hideListener.remove()
    }
  }, [])

  return behaviour
}