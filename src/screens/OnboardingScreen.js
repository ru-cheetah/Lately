import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../constants/colors';
import { phaseOptions, themeOptions } from '../constants/themes';
import { typography } from '../constants/typography';

const OnboardingScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [phase, setPhase] = useState(null);
  const [tone, setTone] = useState(null);

  const handleContinue = () => {
    if (step === 1 && phase) {
      setStep(2);
    } else if (step === 2 && tone) {
      navigation.navigate('CreateEra', { phase, tone });
    }
  };

  const isButtonDisabled = (step === 1 && !phase) || (step === 2 && !tone);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.step}>Step {step} of 2</Text>
          <Text style={styles.title}>
            {step === 1
              ? 'What kind of phase are you in right now?'
              : 'How should this feel?'}
          </Text>
        </View>

        <View style={styles.options}>
          {step === 1
            ? phaseOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.option,
                    phase === option.value && styles.optionSelected,
                  ]}
                  onPress={() => setPhase(option.value)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      phase === option.value && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))
            : themeOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.option,
                    tone === option.value && styles.optionSelected,
                  ]}
                  onPress={() => setTone(option.value)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      tone === option.value && styles.optionTextSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {step === 2 && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setStep(1)}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[
            styles.continueButton,
            isButtonDisabled && styles.buttonDisabled,
          ]}
          onPress={handleContinue}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>
            {step === 2 ? 'Continue' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  step: {
    fontSize: typography.sizes.sm,
    color: colors.textLight,
    marginBottom: 12,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    lineHeight: 32,
  },
  options: {
    gap: 12,
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderRadius: 8,
    backgroundColor: colors.offWhite,
  },
  optionSelected: {
    borderColor: colors.accent,
    backgroundColor: colors.accentLight,
  },
  optionText: {
    fontSize: typography.sizes.base,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  optionTextSelected: {
    color: colors.text,
    fontWeight: typography.weights.semibold,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 12,
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  continueButton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.white,
  },
});

export default OnboardingScreen;
