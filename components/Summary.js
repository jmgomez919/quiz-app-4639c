import React from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  StyleSheet,
} from 'react-native';

// ── Helpers ────────────────────────────────────────────────────────────────────

function isChoiceCorrect(question, choiceIndex) {
  if (question.type === 'multiple-answer') {
    return question.correct.includes(choiceIndex);
  }
  return question.correct === choiceIndex;
}

function isChoiceSelected(question, answer, choiceIndex) {
  if (question.type === 'multiple-answer') {
    return Array.isArray(answer) && answer.includes(choiceIndex);
  }
  return answer === choiceIndex;
}

/**
 * Returns true only when the user's answer is fully correct.
 * For multiple-answer this requires the selected set to exactly match the
 * correct set (order-independent).
 */
function questionIsCorrect(question, answer) {
  if (question.type === 'multiple-answer') {
    if (!Array.isArray(answer)) return false;
    const correct = [...question.correct].sort((a, b) => a - b);
    const given = [...answer].sort((a, b) => a - b);
    return (
      correct.length === given.length && correct.every((v, i) => v === given[i])
    );
  }
  return answer === question.correct;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function ChoiceRow({ text, correct, selected }) {
  // Determine text style
  let textStyle = [styles.choiceText];

  if (correct && selected) {
    // User picked the right answer – bold + green
    textStyle.push(styles.choiceCorrectSelected);
  } else if (!correct && selected) {
    // User picked a wrong answer – strikethrough + red
    textStyle.push(styles.choiceWrongSelected);
  } else if (correct && !selected) {
    // Correct answer the user missed – highlight so they can see it
    textStyle.push(styles.choiceCorrectMissed);
  }

  const prefix = correct ? '✓ ' : '✗ ';
  const prefixStyle = correct ? styles.prefixCorrect : styles.prefixWrong;

  return (
    <View style={styles.choiceRow}>
      <Text style={prefixStyle}>{prefix}</Text>
      <Text style={textStyle}>{text}</Text>
    </View>
  );
}

function QuestionResult({ question, answer, number }) {
  const correct = questionIsCorrect(question, answer);

  return (
    <View style={[styles.card, correct ? styles.cardCorrect : styles.cardWrong]}>
      {/* Question header */}
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.badge,
            correct ? styles.badgeCorrect : styles.badgeWrong,
          ]}
        >
          <Text style={styles.badgeText}>{correct ? 'Correct' : 'Incorrect'}</Text>
        </View>
        <Text style={styles.questionNum}>Q{number}</Text>
      </View>

      <Text style={styles.questionPrompt}>{question.prompt}</Text>

      <Text style={styles.typeLabel}>
        {question.type === 'multiple-choice'
          ? 'Multiple Choice'
          : question.type === 'multiple-answer'
          ? 'Multiple Answer'
          : 'True / False'}
      </Text>

      <View style={styles.choiceList}>
        {question.choices.map((choice, i) => (
          <ChoiceRow
            key={i}
            text={choice}
            correct={isChoiceCorrect(question, i)}
            selected={isChoiceSelected(question, answer, i)}
          />
        ))}
      </View>
    </View>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────

export default function Summary({ route }) {
  const { data, answers } = route.params;

  const score = data.reduce(
    (acc, question, i) => acc + (questionIsCorrect(question, answers[i]) ? 1 : 0),
    0
  );
  const total = data.length;
  const pct = Math.round((score / total) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Score banner */}
        <View style={styles.scoreBanner}>
          <Text style={styles.scoreTitle}>Quiz Complete!</Text>
          <Text testID="total" style={styles.scoreValue}>
            {score} / {total}
          </Text>
          <Text style={styles.scorePct}>{pct}%</Text>
        </View>

        {/* Per-question breakdown */}
        {data.map((question, i) => (
          <QuestionResult
            key={i}
            question={question}
            answer={answers[i]}
            number={i + 1}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f0f4ff',
  },
  scroll: {
    padding: 20,
    paddingBottom: 48,
  },

  // Score banner
  scoreBanner: {
    backgroundColor: '#6366f1',
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  scoreTitle: {
    color: '#e0e7ff',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  scoreValue: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 56,
  },
  scorePct: {
    color: '#c7d2fe',
    fontSize: 20,
    fontWeight: '600',
    marginTop: 2,
  },

  // Question card
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardCorrect: {
    borderLeftColor: '#22c55e',
  },
  cardWrong: {
    borderLeftColor: '#ef4444',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeCorrect: {
    backgroundColor: '#dcfce7',
  },
  badgeWrong: {
    backgroundColor: '#fee2e2',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e293b',
  },
  questionNum: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  questionPrompt: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 6,
    lineHeight: 22,
  },
  typeLabel: {
    fontSize: 11,
    color: '#94a3b8',
    fontStyle: 'italic',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },

  // Choice rows
  choiceList: {
    gap: 6,
  },
  choiceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 4,
  },
  prefixCorrect: {
    color: '#22c55e',
    fontWeight: '700',
    marginRight: 4,
    fontSize: 14,
  },
  prefixWrong: {
    color: '#94a3b8',
    fontWeight: '700',
    marginRight: 4,
    fontSize: 14,
  },
  choiceText: {
    fontSize: 14,
    color: '#475569',
    flex: 1,
    lineHeight: 20,
  },
  // Correct answer the user selected → bold + green
  choiceCorrectSelected: {
    fontWeight: '800',
    color: '#16a34a',
  },
  // Wrong answer the user selected → strikethrough + red
  choiceWrongSelected: {
    textDecorationLine: 'line-through',
    color: '#dc2626',
  },
  // Correct answer the user did NOT select → underline so they can spot it
  choiceCorrectMissed: {
    textDecorationLine: 'underline',
    color: '#ca8a04',
    fontStyle: 'italic',
  },
});
