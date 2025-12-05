export const getAccentColor = (accent) => {
  const colors = {
    pink: 'border-pink-400/60 shadow-pink-500/30 ring-pink-500/20',
    green: 'border-green-400/60 shadow-green-500/30 ring-green-500/20',
    blue: 'border-blue-400/60 shadow-blue-500/30 ring-blue-500/20',
    red: 'border-red-400/60 shadow-red-500/30 ring-red-500/20',
    orange: 'border-orange-400/60 shadow-orange-500/30 ring-orange-500/20',
    purple: 'border-purple-400/60 shadow-purple-500/30 ring-purple-500/20',
    gray: 'border-gray-400/60 shadow-gray-500/30 ring-gray-500/20'
  }
  return colors[accent] || 'border-blue-400/60 shadow-blue-500/30 ring-blue-500/20'
}

export const getVisibleArchetypes = (allItems, currentArchetypeIndex) => {
  const visibleArchetypes = []
  const totalItems = allItems.length
  
  for (let i = -2; i <= 2; i++) {
    const index = (currentArchetypeIndex + i + totalItems) % totalItems
    visibleArchetypes.push({
      ...allItems[index],
      position: i,
      index: index
    })
  }
  
  return visibleArchetypes
}

export const getRandomSelectedArchetype = (archetypes, selectedArchetypes) => {
  const selectedArchs = archetypes.filter(a => selectedArchetypes.includes(a.id) && a.id !== 'group-chat')
  return selectedArchs[Math.floor(Math.random() * selectedArchs.length)]
}

export const getCurrentSelectedArchetypes = (allItems, currentArchetypeIndex, archetypes) => {
  const currentItem = allItems[currentArchetypeIndex]
  if (currentItem.id === 'group-chat') {
    return archetypes.filter(a => a.id !== 'group-chat').map(a => a.id)
  } else {
    return [currentItem.id]
  }
}