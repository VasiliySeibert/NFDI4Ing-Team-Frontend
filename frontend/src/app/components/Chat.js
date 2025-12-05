'use client'

import { motion, AnimatePresence } from 'framer-motion'

export default function Chat({ 
  isChatOpen, 
  setIsChatOpen, 
  selectedArchetypes, 
  messages, 
  archetypes, 
  showArchetypeSelector, 
  setShowArchetypeSelector, 
  selectAllArchetypes, 
  deselectAllArchetypes, 
  toggleArchetypeSelection, 
  isTyping, 
  messagesEndRef, 
  inputMessage, 
  handleInputChange, 
  handleKeyPress, 
  sendMessage, 
  isLoading 
}) {
  return (
    <motion.div 
      className="absolute inset-0 flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
      animate={{ 
        y: isChatOpen ? '0%' : '100%',
        opacity: isChatOpen ? 1 : 0,
        scale: isChatOpen ? 1 : 0.95
      }}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 bg-gray-800/95 backdrop-blur-xl border-b border-gray-700/50 shadow-lg shrink-0">
        <div className="flex items-center space-x-3">
          <motion.button 
            onClick={() => setIsChatOpen(false)}
            className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-700/50 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7 7-7m-7 7h18" />
            </svg>
          </motion.button>
          <div>
            <h2 className="text-white font-bold text-lg">NFDI4ING Teams</h2>
            <p className="text-gray-400 text-xs">
              {selectedArchetypes.length} archetype{selectedArchetypes.length !== 1 ? 's' : ''} • {messages.length} messages
            </p>
          </div>
        </div>
        
        {/* Selected Archetypes Display */}
        <div className="flex items-center space-x-2">
          <div className="flex -space-x-1">
            {archetypes.filter(a => selectedArchetypes.includes(a.id) && a.id !== 'group-chat').slice(0, 4).map((archetype) => (
              <motion.div 
                key={archetype.id}
                className="relative"
                whileHover={{ scale: 1.1 }}
              >
                <div className="w-8 h-8 rounded-full border-2 border-gray-800 overflow-hidden shadow-lg">
                  <img 
                    src={archetype.image} 
                    alt={archetype.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border border-gray-800 bg-green-400" />
              </motion.div>
            ))}
            {selectedArchetypes.length > 4 && (
              <div className="w-8 h-8 rounded-full border-2 border-gray-800 bg-gray-700 flex items-center justify-center shadow-lg">
                <span className="text-xs text-gray-300">+{selectedArchetypes.length - 4}</span>
              </div>
            )}
          </div>
          
          {/* Archetype Selector in Chat */}
          <motion.button
            onClick={() => setShowArchetypeSelector(!showArchetypeSelector)}
            className="p-1.5 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-gray-700/50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
          </motion.button>
          
          <div className="text-xs text-gray-400">
            {isTyping && (
              <motion.span 
                className="flex items-center space-x-1"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                <span>Typing...</span>
              </motion.span>
            )}
          </div>
        </div>
      </div>

      {/* Archetype Selector Dropdown in Chat */}
      <AnimatePresence>
        {showArchetypeSelector && isChatOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800/95 backdrop-blur-xl border-b border-gray-700/50 p-3 shrink-0"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white font-medium text-sm">Active Partners</h3>
              <div className="space-x-1">
                <button
                  onClick={selectAllArchetypes}
                  className="px-2 py-0.5 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded transition-colors"
                >
                  All
                </button>
                <button
                  onClick={deselectAllArchetypes}
                  className="px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white text-xs rounded transition-colors"
                >
                  None
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-6 gap-2">
              {archetypes.filter(a => a.id !== 'group-chat').map((archetype) => (
                <motion.div
                  key={archetype.id}
                  className={`relative p-2 rounded-md border cursor-pointer transition-all duration-200 ${
                    selectedArchetypes.includes(archetype.id)
                      ? 'border-green-500/50 bg-green-900/20'
                      : 'border-gray-600/50 bg-gray-800/50 hover:bg-gray-700/50'
                  }`}
                  onClick={() => toggleArchetypeSelection(archetype.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-center">
                    <div className="relative mb-1">
                      <img 
                        src={archetype.image} 
                        alt={archetype.name}
                        className="w-6 h-6 rounded-full object-cover mx-auto"
                      />
                      <div className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${
                        selectedArchetypes.includes(archetype.id) ? 'bg-green-500' : 'bg-gray-500'
                      } border border-gray-800`} />
                    </div>
                    <p className="text-xs text-white font-medium">{archetype.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {messages.map((message, index) => {
            // Look up archetype details from archetypes array using sender name
            const archetypeObj = message.sender !== 'user' 
              ? archetypes.find(a => a.name === message.sender)
              : null;
            
            return (
              <motion.div 
                key={message.id}
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender !== 'user' && archetypeObj && (
                  <div className="flex items-end space-x-2 mr-2">
                    <motion.div 
                      className="relative"
                      whileHover={{ scale: 1.1 }}
                    >
                      <div 
                        className="w-8 h-8 rounded-full border-2 overflow-hidden shadow-md"
                        style={{borderColor: archetypeObj.chatColor}}
                      >
                        <img 
                          src={archetypeObj.image} 
                          alt={archetypeObj.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-gray-900 bg-green-400" />
                    </motion.div>
                  </div>
                )}
                
                <div className={`max-w-lg ${
                  message.sender === 'user' ? 'order-1' : 'order-2'
                }`}>
                  <motion.div 
                    className={`px-3 py-2 rounded-xl shadow-md ${
                      message.sender === 'user' 
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-sm' 
                        : 'bg-gray-700/90 backdrop-blur-sm text-white rounded-bl-sm border border-gray-600/30'
                    }`}
                    style={{
                      backgroundColor: message.sender !== 'user' && archetypeObj ? `${archetypeObj.chatColor}15` : undefined,
                      borderColor: message.sender !== 'user' && archetypeObj ? `${archetypeObj.chatColor}30` : undefined
                    }}
                    whileHover={{ scale: 1.005 }}
                  >
                    {message.sender !== 'user' && archetypeObj && (
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="text-xs font-semibold" style={{color: archetypeObj.chatColor}}>
                          {archetypeObj.name}
                        </p>
                      </div>
                    )}
                    
                    <p className="text-sm leading-relaxed">{message.message}</p>
                    
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs opacity-50">{message.timestamp}</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-3 bg-gray-800/95 backdrop-blur-xl border-t border-gray-700/50 shrink-0">
        <div className="relative">
          <motion.input
            type="text"
            value={inputMessage}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={`Message ${selectedArchetypes.length} archetype${selectedArchetypes.length !== 1 ? 's' : ''}...`}
            className="w-full px-4 py-3 pr-12 bg-gray-700/80 backdrop-blur-sm border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
            whileFocus={{ scale: 1.005 }}
          />
          <motion.button 
            onClick={sendMessage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-400 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-500/10 disabled:opacity-50"
            disabled={!inputMessage.trim() || isLoading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}