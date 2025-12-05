import { useState } from 'react'
import { getVisibleArchetypes, getAccentColor } from '../lib/archetypeUtils'

export const useCarousel = (allItems) => {
  const [currentArchetypeIndex, setCurrentArchetypeIndex] = useState(0)

  const nextArchetype = () => {
    setCurrentArchetypeIndex((prevIndex) => 
      (prevIndex + 1) % allItems.length
    )
  }

  const prevArchetype = () => {
    setCurrentArchetypeIndex((prevIndex) => 
      prevIndex === 0 ? allItems.length - 1 : prevIndex - 1
    )
  }

  const goToArchetype = (index) => {
    setCurrentArchetypeIndex(index)
  }

  const getCurrentItem = () => allItems[currentArchetypeIndex]
  const isGroupChatSelected = () => getCurrentItem().id === 'group-chat'

  return {
    currentArchetypeIndex,
    nextArchetype,
    prevArchetype,
    goToArchetype,
    getCurrentItem,
    isGroupChatSelected,
    getVisibleArchetypes: () => getVisibleArchetypes(allItems, currentArchetypeIndex),
    getAccentColor
  }
}