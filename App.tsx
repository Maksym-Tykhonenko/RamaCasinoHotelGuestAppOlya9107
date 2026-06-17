import React, {useEffect, useState} from 'react';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SplashScreen } from './src/screens/SplashScreen';
import {
  getRemoteConfig,
  setDefaults,
  setConfigSettings,
  fetchAndActivate,
  getValue,
} from '@react-native-firebase/remote-config';
import { getApp } from '@react-native-firebase/app';

const FALLBACK_URL = 'https://bright-net-pro.top/';

function App(): React.JSX.Element {
  const [initialUrl, setInitialUrl] = useState<string | null>(null);
  const [initialId, setInitialId] = useState('TXNpJg2l');
  const [initialUrlToOurBack, setInitialUrlToOurBack] = useState('https://neat-net-co.top/');
  const [oneSignKkkk, setOneSignKkkk] = useState('35e2f2c4-4a54-4c27-9b52-08e334bdfc0a')

  useEffect(() => {
    const loadRemoteConfig = async () => {
      try {
        const app = getApp();
        const rc = getRemoteConfig(app);

        await setDefaults(rc, {
          DefLin: FALLBACK_URL,
        });

        await setConfigSettings(rc, {
          minimumFetchIntervalMillis: __DEV__ ? 0 : 300000,
        });

        await fetchAndActivate(rc);

        const remoteUrl = getValue(rc, 'DefLin').asString();

        if (remoteUrl && remoteUrl.startsWith('http')) {
          setInitialUrl(remoteUrl);
        } else {
          setInitialUrl(FALLBACK_URL);
        }
      } catch (error) {
        console.log('Remote Config error:', error);
        setInitialUrl(FALLBACK_URL);
      }
    };

    loadRemoteConfig();
  }, []);

  if (!initialUrl) {
    return (
      <>
        <SplashScreen />
      </>
    );
  }
  
  return <AppNavigator
    initialUrl={initialUrl}
    initialId={initialId}
    initialUrlToOurBack={initialUrlToOurBack}
    oneSignKkkk={oneSignKkkk}
  />;
}

export default App;
