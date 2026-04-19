import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import QuestionScreen from './components/Question';
import SummaryScreen from './components/Summary';

// ── Named exports required by the spec ────────────────────────────────────────
export { default as Question } from './components/Question';
export { default as Summary } from './components/Summary';

// ── Sample data ───────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    prompt: "What is the mascot of the University of Central Florida (UCF)?",
    type: 'multiple-choice',
    choices: ['A Knight', 'A Devil', 'A Dog', 'A Horse'],
    correct: 0,
  },
  {
    prompt: "What are the official colors of the UCF Knights sports teams?",
    type: 'multiple-answer',
    choices: ['Black', 'Gold', 'Blue', 'Red'],
    correct: [0, 1],
  },
  {
    prompt: "True or False: The UCF Knights athletic program was formed in the 1960s.",
    type: 'true-false',
    choices: ['True', 'False'],
    correct: 0,
  },
  {
    prompt: "The UCF Knights compete in what division of college sports?",
    type: 'multiple-choice',
    choices: ['Division I', 'Division II', 'Division III', 'NAIA'],
    correct: 0,
  },
  {
    prompt: "True or False: UCF's previous mascot was an astronaut.",
    type: 'true-false',
    choices: ['True', 'False'],
    correct: 0,
  },
];

// ── Navigation ────────────────────────────────────────────────────────────────
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          // Disable the back gesture / back button globally
          headerBackVisible: false,
          gestureEnabled: false,
          headerStyle: { backgroundColor: '#f0f4ff' },
          headerTintColor: '#1e293b',
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: '#f0f4ff' },
        }}
      >
        <Stack.Screen
          name="Question"
          component={QuestionScreen}
          initialParams={{ data: QUESTIONS, index: 0, answers: [] }}
          options={{ title: 'Quiz' }}
        />
        <Stack.Screen
          name="Summary"
          component={SummaryScreen}
          options={{ title: 'Results', headerBackVisible: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
