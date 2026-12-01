import { WebView } from '@amazon-devices/webview';
import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';

const PORTAL_TV_URL = 'https://portal.cabledeals.net/tv/?platform=vega';

export const App = () => {
  const webRef = useRef<any>(null);

  return (
    <View style={styles.container}>
      <WebView
        ref={webRef}
        hasTVPreferredFocus={true}
        source={{ uri: PORTAL_TV_URL }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        style={styles.webview}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  webview: {
    flex: 1,
  },
});

export default App;
