'use client'

import { motion } from 'framer-motion'

export default function ArchetypeCarousel({ 
  isChatOpen, 
  archetypes, 
  allItems, 
  currentArchetypeIndex, 
  getVisibleArchetypes, 
  getAccentColor, 
  getCurrentItem, 
  isGroupChatSelected, 
  prevArchetype, 
  nextArchetype, 
  goToArchetype, 
  inputMessage, 
  handleInputChange, 
  handleKeyPress, 
  sendMessage, 
  inputRef 
}) {
  return (
    <motion.div 
      className={`absolute inset-0 flex flex-col justify-center p-4 ${isChatOpen ? 'pointer-events-none' : ''} overflow-hidden`}
      animate={{ 
        y: isChatOpen ? '-100%' : '0%',
        opacity: isChatOpen ? 0 : 1,
        scale: isChatOpen ? 0.95 : 1
      }}
      transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="w-full max-w-6xl mx-auto text-center">
        
        {/* Compact Archetype Carousel */}
        <div className="mb-8">
          <div className="relative h-[280px] overflow-visible">
            
            {/* Carousel Track */}
            <div className="flex items-center justify-center h-full relative">
              {getVisibleArchetypes().map((item) => {
                const { position, index } = item
                const isCenter = position === 0
                const isAdjacent = Math.abs(position) === 1
                const isVisible = Math.abs(position) <= 2
                
                const xOffset = position * 200
                const scale = isCenter ? 1 : isAdjacent ? 0.8 : 0.65
                const opacity = isCenter ? 1 : isAdjacent ? 0.7 : 0.4
                const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10
                
                return (
                  <motion.div
                    key={`${index}-${currentArchetypeIndex}`}
                    className="absolute cursor-pointer"
                    initial={{ 
                      x: xOffset,
                      scale: scale,
                      opacity: opacity,
                      zIndex: zIndex,
                      rotateY: position * 5
                    }}
                    animate={{ 
                      x: xOffset,
                      scale: scale,
                      opacity: isVisible ? opacity : 0,
                      zIndex: zIndex,
                      rotateY: position * 4
                    }}
                    transition={{ 
                      duration: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      type: "tween"
                    }}
                    onClick={() => !isCenter && goToArchetype(index)}
                    whileHover={isCenter ? { scale: 1.05 } : { scale: scale * 1.05 }}
                  >
                    {/* Compact Card Container */}
                    <div className={`
                      relative rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm
                      ${isCenter ? 'w-48 h-48' : 'w-36 h-36'}
                      ${isCenter ? getAccentColor(item.accent) : 'border-gray-600/30 shadow-black/50'}
                      ${isCenter ? 'border-2 ring-2' : 'border border-opacity-20'}
                      transition-all duration-600
                    `}>
                      {/* Status Indicator */}
                      {isCenter && (
                        <div className="absolute top-2 right-2 z-10">
                          <div className={`w-2 h-2 rounded-full ${
                            item.id === 'group-chat' || item.status === 'online' ? 'bg-green-400' : 'bg-gray-400'
                          } ring-1 ring-white shadow-md animate-pulse`} />
                        </div>
                      )}

                      {/* Item Image */}
                      <div className="relative w-full h-full">
                        {item.id === 'group-chat' ? (
                          <div className="w-full h-full bg-gradient-to-br from-gray-500 via-gray-600 to-gray-700 flex items-center justify-center">
                            <div className="grid grid-cols-2 gap-1 p-4">
                              {archetypes.filter(a => a.id !== 'group-chat').slice(0, 4).map((archetype, idx) => (
                                <div key={archetype.id} className="w-8 h-8 rounded-full border border-white/30 overflow-hidden">
                                  <img 
                                    src={archetype.image} 
                                    alt={archetype.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                          </div>
                        ) : (
                          <img 
                            src={item.image}
                            alt={`Meet ${item.name}`}
                            className="w-full h-full object-cover transition-all duration-600"
                            draggable={false}
                            style={{
                              filter: !isCenter ? 'brightness(0.6) contrast(0.8)' : 'brightness(1) contrast(1.1)'
                            }}
                          />
                        )}

                        <div className={`
                          absolute inset-0 transition-all duration-600
                          ${isCenter 
                            ? `bg-gradient-to-t ${item.color} opacity-20` 
                            : 'bg-gradient-to-t from-black/70 via-black/30 to-transparent'
                          }
                        `} />
                        
                        {isCenter && (
                          <motion.div
                            key={`overlay-${currentArchetypeIndex}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent"
                          >
                            <div className="text-center">
                              <motion.h3 
                                className={`text-white text-sm font-bold mb-1 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                              >
                                {item.name}
                              </motion.h3>
                              <motion.p 
                                className="text-gray-200 text-xs leading-relaxed mb-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                              >
                                {item.title}
                              </motion.p>
                              
                              {/* Compact Expertise Tags */}
                              <motion.div 
                                className="flex justify-center gap-1 mb-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                              >
                                {item.expertise.slice(0, 2).map((skill, idx) => (
                                  <span 
                                    key={idx}
                                    className="px-1.5 py-0.5 bg-white/20 rounded-full text-xs text-white backdrop-blur-sm"
                                  >
                                    {skill.split(' ')[0]}
                                  </span>
                                ))}
                              </motion.div>
                              
                              <motion.div
                                className={`w-12 h-0.5 rounded-full bg-gradient-to-r ${item.color} mx-auto`}
                                initial={{ width: 0 }}
                                animate={{ width: 48 }}
                                transition={{ delay: 0.7, duration: 0.4 }}
                              />
                            </div>
                          </motion.div>
                        )}
                        
                        {/* Static overlay for non-center images */}
                        {!isCenter && (
                          <div className="absolute inset-0 bg-black/40" />
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* Compact Navigation */}
            <motion.button
              onClick={prevArchetype}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-md z-40 border border-white/10 shadow-lg"
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>

            <motion.button
              onClick={nextArchetype}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-md z-40 border border-white/10 shadow-lg"
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>

            {/* Compact Counter */}
            <div className="absolute top-4 right-4 bg-black/80 text-white px-2 py-1 rounded-lg text-xs backdrop-blur-md z-40 border border-white/10 shadow-lg">
              <span className="font-mono">{String(currentArchetypeIndex + 1).padStart(2, '0')}/{String(allItems.length).padStart(2, '0')}</span>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-4 space-x-2">
            {allItems.map((item, index) => (
              <motion.button
                key={index}
                onClick={() => goToArchetype(index)}
                className={`relative overflow-hidden rounded-full transition-all duration-300 ${
                  index === currentArchetypeIndex 
                    ? 'w-8 h-3' 
                    : 'w-3 h-3 hover:w-4'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <div className={`
                  w-full h-full rounded-full transition-all duration-300 shadow-md
                  ${index === currentArchetypeIndex 
                    ? `bg-gradient-to-r ${item.color}` 
                    : 'bg-gray-600 hover:bg-gray-500'
                  }
                `} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Compact Content Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="space-y-4"
        >
          {/* Dynamic Title */}
          <h1 className={`text-white text-3xl font-bold mb-3 bg-gradient-to-r ${getCurrentItem().color} bg-clip-text text-transparent`}>
            {isGroupChatSelected() ? 'Group Chat Mode' : `Meet ${getCurrentItem().name}`}
          </h1>

          {/* Description */}
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              {getCurrentItem().description}
            </p>
            <div className="flex justify-center space-x-2 mb-6">
              {getCurrentItem().expertise.map((skill, idx) => (
                <span 
                  key={idx}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium bg-gradient-to-r ${getCurrentItem().color} text-white shadow-lg`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="w-full max-w-2xl mx-auto">
            <div className="relative group">
              <motion.input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={handleInputChange}
                onKeyPress={handleKeyPress}
                placeholder={
                  isGroupChatSelected() 
                    ? `Start group conversation with all ${archetypes.filter(a => a.id !== 'group-chat').length} archetypes...`
                    : `Start conversation with ${getCurrentItem().name}...`
                }
                className="w-full px-6 py-4 pr-14 bg-gray-800/80 backdrop-blur-xl border-2 border-gray-600/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 shadow-xl"
                whileFocus={{ scale: 1.01 }}
              />
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={sendMessage}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-400 transition-colors duration-200 p-2 rounded-full hover:bg-blue-500/10"
                disabled={!inputMessage.trim()}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
            <motion.p 
              className="text-gray-500 text-sm mt-3 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {isGroupChatSelected() 
                ? `Engage with all ${archetypes.filter(a => a.id !== 'group-chat').length} NFDI4ING research experts`
                : `Engage with ${getCurrentItem().name} - ${getCurrentItem().title}`
              }
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}