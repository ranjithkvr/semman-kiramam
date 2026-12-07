import React from 'react';
import { StyleSheet, View } from 'react-native';

const frameStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  border: 0,
  display: 'block',
};

export default function WebHomeScreen() {
  return (
    <View style={styles.root}>
      <iframe
        title="Semman Kiramam"
        src="/website/index.html"
        style={frameStyle}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
