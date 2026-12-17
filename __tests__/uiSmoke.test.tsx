import React from 'react';
import { it, expect, jest } from '@jest/globals';
import renderer, { act, ReactTestRenderer } from 'react-test-renderer';
import { GameProvider } from '../src/state/GameContext';

// Screens use useFocusEffect, which needs a navigation context. In this smoke
// test it is replaced with a plain effect so each screen can mount standalone.
jest.mock('@react-navigation/native', () => {
  const actual = jest.requireActual('@react-navigation/native') as Record<string, unknown>;
  const React2 = require('react');
  return {
    ...actual,
    useFocusEffect: (cb: () => void | (() => void)) => React2.useEffect(cb, [cb]),
  };
});

import HomeScreen from '../src/screens/HomeScreen';
import MapScreen from '../src/screens/MapScreen';
import AddQuestScreen from '../src/screens/AddQuestScreen';
import SettingsScreen from '../src/screens/SettingsScreen';
import ProfileScreen from '../src/screens/ProfileScreen';

const nav = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
};

const render = async (element: React.ReactElement) => {
  let tree: ReactTestRenderer | undefined;
  await act(async () => {
    tree = renderer.create(<GameProvider>{element}</GameProvider>);
  });
  expect(tree!.toJSON()).toBeTruthy();
  await act(async () => {
    tree!.unmount();
  });
};

it('renders Home', async () => {
  await render(<HomeScreen navigation={nav} />);
}, 20000);

it('renders Map', async () => {
  await render(<MapScreen navigation={nav} />);
}, 20000);

it('renders AddQuest', async () => {
  await render(<AddQuestScreen navigation={nav} route={{ params: {} }} />);
}, 20000);

it('renders Settings', async () => {
  await render(<SettingsScreen />);
}, 20000);

it('renders Profile', async () => {
  await render(<ProfileScreen navigation={nav} />);
}, 20000);
