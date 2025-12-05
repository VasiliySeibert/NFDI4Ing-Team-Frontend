'use client'

import ParticleBackground from './components/ParticleBackground'
import Header from './components/Header'
import ArchetypeCarousel from './components/ArchetypeCarousel'
import Chat from './components/Chat'
import { archetypes } from './lib/archetypes'
import { useChatLogic } from './hooks/useChatLogic'
import { useCarousel } from './hooks/useCarousel'
import { useState } from 'react'

export default function Home() {
  const [isConnected, setIsConnected] = useState(false)
  const [onlineArchetypes, setOnlineArchetypes] = useState([])
  
  const allItems = archetypes
  const carousel = useCarousel(allItems)
  
  const chatLogic = useChatLogic(archetypes, allItems, carousel.currentArchetypeIndex)

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex flex-col relative">
      <ParticleBackground />
      
      <Header 
        isChatOpen={chatLogic.isChatOpen}
        isConnected={isConnected}
        unreadCount={chatLogic.unreadCount}
      />

      <div className="flex-1 relative overflow-hidden">
        <ArchetypeCarousel 
          isChatOpen={chatLogic.isChatOpen}
          archetypes={archetypes}
          allItems={allItems}
          currentArchetypeIndex={carousel.currentArchetypeIndex}
          getVisibleArchetypes={carousel.getVisibleArchetypes}
          getAccentColor={carousel.getAccentColor}
          getCurrentItem={carousel.getCurrentItem}
          isGroupChatSelected={carousel.isGroupChatSelected}
          prevArchetype={carousel.prevArchetype}
          nextArchetype={carousel.nextArchetype}
          goToArchetype={carousel.goToArchetype}
          inputMessage={chatLogic.inputMessage}
          handleInputChange={chatLogic.handleInputChange}
          handleKeyPress={chatLogic.handleKeyPress}
          sendMessage={chatLogic.sendMessage}
          inputRef={chatLogic.inputRef}
        />

        <Chat 
          isChatOpen={chatLogic.isChatOpen}
          setIsChatOpen={chatLogic.setIsChatOpen}
          selectedArchetypes={chatLogic.selectedArchetypes}
          messages={chatLogic.messages}
          archetypes={archetypes}
          showArchetypeSelector={chatLogic.showArchetypeSelector}
          setShowArchetypeSelector={chatLogic.setShowArchetypeSelector}
          selectAllArchetypes={chatLogic.selectAllArchetypes}
          deselectAllArchetypes={chatLogic.deselectAllArchetypes}
          toggleArchetypeSelection={chatLogic.toggleArchetypeSelection}
          isTyping={chatLogic.isTyping}
          messagesEndRef={chatLogic.messagesEndRef}
          inputMessage={chatLogic.inputMessage}
          handleInputChange={chatLogic.handleInputChange}
          handleKeyPress={chatLogic.handleKeyPress}
          sendMessage={chatLogic.sendMessage}
          isLoading={chatLogic.isLoading}
        />
      </div>
    </div>
  )
}
