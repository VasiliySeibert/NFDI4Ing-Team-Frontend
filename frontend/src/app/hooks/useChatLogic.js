import { useState, useEffect, useRef } from 'react'
import { getCurrentSelectedArchetypes } from '../lib/archetypeUtils'

export const useChatLogic = (archetypes, allItems, currentArchetypeIndex) => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [selectedArchetypes, setSelectedArchetypes] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [showArchetypeSelector, setShowArchetypeSelector] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    setSelectedArchetypes(archetypes.filter(a => a.id !== 'group-chat').map(a => a.id))
    // Create session when component mounts
    createSession()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isChatOpen) {
      setUnreadCount(0)
    }
  }, [isChatOpen])

  const createSession = async () => {
    try {
      const response = await fetch('http://localhost:8000/session/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      if (!response.ok) {
        throw new Error('Failed to create session')
      }

      const data = await response.json()
      setSessionId(data.session_id)
      console.log('Session created:', data.session_id)
    } catch (error) {
      console.error('Error creating session:', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    if (!isChatOpen) {
      const newSelectedArchetypes = getCurrentSelectedArchetypes(allItems, currentArchetypeIndex, archetypes)
      setSelectedArchetypes(newSelectedArchetypes)
      setIsChatOpen(true)
    }

    const userMessage = {
      id: Date.now(),
      message: inputMessage.trim(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setIsTyping(true)

    try {
      // Get the currently selected item from the carousel
      const currentItem = allItems[currentArchetypeIndex]
      
      if (currentItem.id === 'group-chat') {
        // Handle group chat - multiple archetypes can respond via API calls
        const availableArchetypes = archetypes.filter(a => selectedArchetypes.includes(a.id) && a.id !== 'group-chat')
        const numberOfResponses = Math.min(availableArchetypes.length, Math.floor(Math.random() * 2) + 1)
        
        // Send multiple API requests from different archetypes
        for (let i = 0; i < numberOfResponses; i++) {
          setTimeout(async () => {
            try {
              const randomArchetype = availableArchetypes[Math.floor(Math.random() * availableArchetypes.length)]
              
              // Make API call for each archetype
              const response = await fetch(`http://localhost:8000/chat/${sessionId}`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  message: inputMessage.trim(),
                  sender: randomArchetype.name
                })
              })

              if (!response.ok) {
                throw new Error('Network response was not ok')
              }

              const data = await response.json()
              
              // Add API response to messages
              const groupResponseMessage = {
                id: data.id,
                message: data.message,
                sender: randomArchetype.name,
                timestamp: data.timestamp
              }

              setMessages(prev => [...prev, groupResponseMessage])
              
            } catch (error) {
              console.error('Error in group chat response:', error)
              // Fallback for individual archetype in group chat
              const randomArchetype = availableArchetypes[Math.floor(Math.random() * availableArchetypes.length)]
              const errorMessage = {
                id: Date.now() + i + 100,
                message: 'Sorry, I encountered an error. Please try again.',
                sender: randomArchetype.name,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
              setMessages(prev => [...prev, errorMessage])
            }
          }, (i + 1) * 1500)
        }
        
        setTimeout(() => {
          setIsLoading(false)
          setIsTyping(false)
        }, numberOfResponses * 1500)
        
      } else {
        // Handle single archetype response
        const selectedArchetype = archetypes.find(a => a.id === currentItem.id) || archetypes[0]
        
        // Send message to backend API
        const response = await fetch(`http://localhost:8000/chat/${sessionId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: inputMessage.trim(),
            sender: selectedArchetype.name
          })
        })

        if (!response.ok) {
          throw new Error('Network response was not ok')
        }

        const data = await response.json()
        
        // Add API response to messages
        const responseMessage = {
          id: data.id,
          message: data.message,
          sender: selectedArchetype.name,
          timestamp: data.timestamp
        }

        console.log(`API response: ${JSON.stringify(responseMessage)}`)

        setMessages(prev => [...prev, responseMessage])
      }
    } catch (error) {
      console.error('Error sending message:', error)
      // Fallback message in case of error
      const currentItem = allItems[currentArchetypeIndex]
      
      if (currentItem.id === 'group-chat') {
        // For group chat error, use first available archetype
        const availableArchetypes = archetypes.filter(a => selectedArchetypes.includes(a.id) && a.id !== 'group-chat')
        const fallbackArchetype = availableArchetypes[0] || archetypes[0]
        const errorMessage = {
          id: Date.now() + 1,
          message: 'Sorry, I encountered an error. Please try again.',
          sender: fallbackArchetype.name,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, errorMessage])
      } else {
        // For single archetype error
        const fallbackArchetype = archetypes.find(a => a.id === currentItem.id) || archetypes[0]
        const errorMessage = {
          id: Date.now() + 1,
          message: 'Sorry, I encountered an error. Please try again.',
          sender: fallbackArchetype.name,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, errorMessage])
      }
    } finally {
      setIsLoading(false)
      setIsTyping(false)
    }

    setInputMessage('')
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleInputChange = (e) => {
    setInputMessage(e.target.value)
  }

  const toggleArchetypeSelection = (archetypeId) => {
    setSelectedArchetypes(prev => 
      prev.includes(archetypeId) 
        ? prev.filter(id => id !== archetypeId)
        : [...prev, archetypeId]
    )
  }

  const selectAllArchetypes = () => {
    setSelectedArchetypes(archetypes.filter(a => a.id !== 'group-chat').map(a => a.id))
  }

  const deselectAllArchetypes = () => {
    setSelectedArchetypes([])
  }

  return {
    messages,
    setMessages,
    inputMessage,
    handleInputChange,
    isLoading,
    setIsLoading,
    isChatOpen,
    setIsChatOpen,
    selectedArchetypes,
    setSelectedArchetypes,
    unreadCount,
    setUnreadCount,
    isTyping,
    setIsTyping,
    showArchetypeSelector,
    setShowArchetypeSelector,
    sessionId,
    messagesEndRef,
    inputRef,
    sendMessage,
    handleKeyPress,
    toggleArchetypeSelection,
    selectAllArchetypes,
    deselectAllArchetypes,
    scrollToBottom
  }
}