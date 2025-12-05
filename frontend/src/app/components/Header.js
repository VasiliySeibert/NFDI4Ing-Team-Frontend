'use client'

import { motion } from 'framer-motion'
import Image from "next/image"

export default function Header({ isChatOpen, isConnected, unreadCount }) {
  return (
    <>
      {!isChatOpen && (
        <motion.header 
          className="relative z-10 bg-transparent backdrop-blur-none border-b border-transparent shadow-none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center px-6 py-4">
            {/* Connection Status */}
            <div className="absolute top-2 right-2">
              <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
            </div>

            {/* Left Side - TU Clausthal */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div 
                className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg p-1"
                whileHover={{ scale: 1.05 }}
              >
                <Image 
                  src="/images/logos/tuc-logo.png" 
                  alt="TU Clausthal" 
                  width={40} 
                  height={40} 
                  className="object-contain"
                />
              </motion.div>
              <div>
                <h2 className="text-white font-semibold text-lg">TU Clausthal</h2>
                <p className="text-gray-400 text-sm">University</p>
              </div>
            </motion.div>
            
            {/* Center - Main Title */}
            <div className="text-center">
              <motion.h1 
                className="text-4xl font-bold text-white"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                NFDI4ING Teams
              </motion.h1>
              
              <motion.p 
                className="text-gray-300 text-sm mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Archetype Discovery Platform
              </motion.p>
              
              {unreadCount > 0 && !isChatOpen && (
                <motion.div 
                  className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded-full mt-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {unreadCount} new message{unreadCount !== 1 ? 's' : ''}
                </motion.div>
              )}
            </div>
            
            {/* Right Side - NFDI4ING */}
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-right">
                <h2 className="text-white font-semibold text-lg">NFDI4ING</h2>
                <p className="text-gray-400 text-sm">Research Infrastructure</p>
              </div>
              <motion.div 
                className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg p-1"
                whileHover={{ scale: 1.05 }}
              >
                <Image 
                  src="/images/logos/nfdi4ing-logo.png" 
                  alt="NFDI4ING" 
                  width={40} 
                  height={40} 
                  className="object-contain"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.header>
      )}
    </>
  )
}