import * as ImagePicker from 'expo-image-picker';
import { useContext, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { AuthContext } from '../context/AuthContext';
import { firestoreService } from '../services/firestoreService';
import { storageService } from '../services/storageService';

const AddMomentScreen = ({ navigation, route }) => {
  const { eraId } = route.params;
  const { user } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePicture = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please allow access to your camera');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleChooseMedia = () => {
    Alert.alert('Add a photo', 'Choose a source', [
      {
        text: 'Camera',
        onPress: takePicture,
      },
      {
        text: 'Gallery',
        onPress: pickImage,
      },
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
    ]);
  };

  const handleSaveMoment = async () => {
    if (!image && !text) {
      Alert.alert('Please add a photo or write something');
      return;
    }

    setLoading(true);
    try {
      const momentId = await firestoreService.createMoment(user.uid, eraId, {
        text: text.trim() || '',
        imageUrl: '',
      });

      if (image) {
        const imageUrl = await storageService.uploadImage(
          user.uid,
          eraId,
          momentId,
          image
        );

        await firestoreService.updateEra(user.uid, eraId, {});
      }

      Alert.alert('Moment saved', 'Added to your era');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerButton}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add a moment</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 ? (
          <>
            <Text style={styles.sectionTitle}>What did you want to remember?</Text>

            <TouchableOpacity
              style={styles.mediaButton}
              onPress={handleChooseMedia}
              disabled={loading}
            >
              <Text style={styles.mediaButtonText}>📸 Add a photo</Text>
            </TouchableOpacity>

            {image && (
              <View style={styles.imagePreview}>
                <Image
                  source={{ uri: image }}
                  style={styles.previewImage}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => setImage(null)}
                  disabled={loading}
                >
                  <Text style={styles.removeImageText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity
              style={styles.textButton}
              onPress={() => setStep(2)}
              disabled={loading}
            >
              <Text style={styles.textButtonText}>✍️ Write something</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.saveButton,
                !image && !text && styles.saveButtonDisabled,
              ]}
              onPress={handleSaveMoment}
              disabled={!image || loading}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.saveButtonText}>
                  {image ? 'Save moment' : 'Continue'}
                </Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>
              What's on your mind?
            </Text>

            <TextInput
              style={styles.textInput}
              placeholder="Write your thoughts..."
              placeholderTextColor={colors.textLight}
              value={text}
              onChangeText={setText}
              multiline
              numberOfLines={6}
              editable={!loading}
            />

            <TouchableOpacity
              style={[
                styles.backToMediaButton,
              ]}
              onPress={() => setStep(1)}
              disabled={loading}
            >
              <Text style={styles.backToMediaText}>Back to photo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.saveButton,
                !text && !image && styles.saveButtonDisabled,
              ]}
              onPress={handleSaveMoment}
              disabled={!text || loading}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.saveButtonText}>Save moment</Text>
              )}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  headerButton: {
    fontSize: typography.sizes.base,
    color: colors.accent,
    fontWeight: typography.weights.semibold,
  },
  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 24,
    lineHeight: 28,
  },
  mediaButton: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    backgroundColor: colors.offWhite,
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  mediaButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  imagePreview: {
    marginBottom: 24,
  },
  previewImage: {
    width: '100%',
    height: 240,
    borderRadius: 8,
    backgroundColor: colors.lightGray,
    marginBottom: 12,
  },
  removeImageButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignSelf: 'flex-end',
  },
  removeImageText: {
    fontSize: typography.sizes.sm,
    color: colors.error,
    fontWeight: typography.weights.semibold,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.lightGray,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: typography.sizes.sm,
    color: colors.textLight,
  },
  textButton: {
    paddingVertical: 20,
    paddingHorizontal: 24,
    backgroundColor: colors.offWhite,
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  textButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  textInput: {
    backgroundColor: colors.offWhite,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: typography.sizes.base,
    color: colors.text,
    marginBottom: 24,
    textAlignVertical: 'top',
  },
  backToMediaButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  backToMediaText: {
    fontSize: typography.sizes.base,
    color: colors.text,
    fontWeight: typography.weights.semibold,
  },
  saveButton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.white,
  },
});

export default AddMomentScreen;
