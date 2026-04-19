import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  BackHandler,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { ButtonGroup } from '@rneui/themed';

export default function Question({ route, navigation }) {
  const { data, index, answers = [] } = route.params;
  const question = data[index];
  const isMultiAnswer = question.type === 'multiple-answer';

  // Single-select state (multiple-choice and true-false)
  const [selectedIndex, setSelectedIndex] = useState(null);
  // Multi-select state (multiple-answer)
  const [selectedIndexes, setSelectedIndexes] = useState([]);

  // Disable the hardware back button so there is no way to revisit a question
  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => true);
      return () => sub.remove();
    }, [])
  );

  const isAnswered = isMultiAnswer
    ? selectedIndexes.length > 0
    : selectedIndex !== null;

  const handleNext = () => {
    const answer = isMultiAnswer ? [...selectedIndexes] : selectedIndex;
    const newAnswers = [...answers, answer];
    const isLast = index === data.length - 1;

    if (isLast) {
      // Replace so there is nothing to navigate back to
      navigation.replace('Summary', { data, answers: newAnswers });
    } else {
      navigation.replace('Question', {
        data,
        index: index + 1,
        answers: newAnswers,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.counter}>
          Question {index + 1} of {data.length}
        </Text>

        <Text style={styles.prompt}>{question.prompt}</Text>

        {isMultiAnswer && (
          <Text style={styles.hint}>Select all that apply</Text>
        )}

        <ButtonGroup
          testID="choices"
          buttons={question.choices}
          selectedIndex={!isMultiAnswer ? selectedIndex : undefined}
          selectedIndexes={isMultiAnswer ? selectedIndexes : undefined}
          onPress={isMultiAnswer ? setSelectedIndexes : setSelectedIndex}
          selectMultiple={isMultiAnswer}
          vertical
          containerStyle={styles.buttonGroup}
          buttonStyle={styles.choiceButton}
          textStyle={styles.choiceText}
          selectedButtonStyle={styles.selectedButton}
          selectedTextStyle={styles.selectedText}
        />

        <TouchableOpacity
          testID="next-question"
          style={[styles.nextBtn, !isAnswered && styles.nextBtnDisabled]}
          onPress={handleNext}
          disabled={!isAnswered}
          activeOpacity={0.8}
        >
          <Text style={styles.nextBtnText}>
            {index === data.length - 1 ? 'See Results' : 'Next Question →'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  scroll: {
    padding: 20,
    paddingBottom: 40,
  },
  counter: {
    fontSize: 13,
    color: '#6b7280',
    fontWeight: '500',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  prompt: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
    lineHeight: 30,
  },
  hint: {
    fontSize: 13,
    color: '#6366f1',
    fontStyle: 'italic',
    marginBottom: 4,
  },
  buttonGroup: {
    marginTop: 16,
    marginBottom: 24,
    borderRadius: 12,
    borderColor: '#c7d2fe',
    overflow: 'hidden',
  },
  choiceButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 14,
  },
  choiceText: {
    color: '#1e293b',
    fontSize: 15,
    textAlign: 'left',
    paddingHorizontal: 6,
  },
  selectedButton: {
    backgroundColor: '#6366f1',
  },
  selectedText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  nextBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  nextBtnDisabled: {
    backgroundColor: '#c7d2fe',
    shadowOpacity: 0,
    elevation: 0,
  },
  nextBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
