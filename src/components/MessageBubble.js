import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MessageBubble = ({ message, isOwn }) => {
  return (
    <View style={[styles.container, isOwn ? styles.own : styles.other]}>
      {!isOwn && <Text style={styles.sender}>{message.sender}</Text>}
      <Text style={[styles.text, isOwn && styles.ownText]}>{message.text}</Text>
      <Text style={styles.time}>{message.time}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
  },
  own: {
    alignSelf: 'flex-end',
    backgroundColor: '#0084ff',
  },
  other: {
    alignSelf: 'flex-start',
    backgroundColor: '#e0e0e0',
  },
  sender: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    fontSize: 16,
  },
  ownText: {
    color: 'white',
  },
  time: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'right',
  },
});

export default MessageBubble;