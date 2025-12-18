import React, { useState, useContext, useRef, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import MessageBubble from '../components/MessageBubble';
import ChatInput from '../components/ChatInput';
import ChatHeader from '../components/ChatHeader';

const ChatScreen = () => {
  const { user } = useContext(AuthContext);
  const [messages, setMessages] = useState([
    { id: '1', text: 'Welcome to MiniChat!', sender: 'System', time: '10:00' },
    { id: '2', text: 'Hello everyone!', sender: 'Alice', time: '10:01' },
    { id: '3', text: 'Hi Alice!', sender: 'Bob', time: '10:02' },
  ]);
  
  const flatListRef = useRef();

  const handleSend = (text) => {
    const newMessage = {
      id: Date.now().toString(),
      text: text,
      sender: user.name,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
  };

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <View style={styles.container}>
      <ChatHeader title="EMSI Chat" />
      
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageBubble
            message={item}
            isOwn={item.sender === user?.name}
          />
        )}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
      />
      
      <ChatInput onSend={handleSend} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 10,
  },
});

export default ChatScreen;