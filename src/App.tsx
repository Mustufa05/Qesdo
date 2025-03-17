import {LogBox, StyleSheet} from 'react-native';
import React from 'react';
import {Provider} from 'react-redux';
import RootNavigator from './navigation/RootNavigator';
import { PersistGate } from 'redux-persist/integration/react';
import { pStore, store } from './Store/Data/Store';


const App = () => {
  LogBox.ignoreAllLogs();
  return (
    <>
      <Provider store={store}>
        <PersistGate persistor={pStore}>
          <RootNavigator />
        </PersistGate>
      </Provider>
    </>
  );
};

export default App;

const styles = StyleSheet.create({});
