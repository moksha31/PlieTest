import React from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ActivityIndicator,
  ScrollView, KeyboardAvoidingView, Platform, StatusBar, Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useSignInVM from './useSignIn';
import { Images } from '@src/assets';
import { scaleWidth } from '@src/utils';
import { PressableButton } from '@src/core';

const SignInScreen = () => {
  const {
    email, setEmail, password, setPassword,
    isLoading, handleSubmit, styles, color,
    showPassword, clickOnShowHidePassword
  } = useSignInVM();

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1, backgroundColor:color.backgroundColor}}>
          
          {/* Hero / Logo Section */}
          <View style={styles.topSection}>
            <Text style={styles.logoText}>Plie</Text>
            <Image source={Images.APP_ICON} />
          </View>

          <View style={styles.formSection}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="email@email.com"
                placeholderTextColor={color.placeholderColor}
                keyboardType="email-address"
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={[styles.inputContainer, {flexDirection: 'row', alignItems: 'center', paddingRight:scaleWidth(12)}]}>
              <TextInput
                style={[styles.input, {flex: 1}]}
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor={color.placeholderColor}
                secureTextEntry={!showPassword}
              />
              <PressableButton  onPress={clickOnShowHidePassword}>
                <Image source={Images.EYE_ICON} />
              </PressableButton>
            </View>

            <PressableButton style={styles.forgotPassword}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </PressableButton>

              <PressableButton 
                style={styles.loginBtn} 
                onPress={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginBtnText}>Sign In</Text>}
              </PressableButton>

            <Text style={styles.memberText}>
              Not a member? <Text style={styles.signUpLink}>Sign Up Here</Text>
            </Text>

            {/* Social Login Section */}
            <View style={styles.socialDivider}>
               <View style={styles.line} />
               <Text style={styles.socialText}>or Sign In with:</Text>
               <View style={styles.line} />
            </View>

            <View style={styles.socialRow}>
               <PressableButton style={styles.socialIcon}>
                  <Image source={Images.GOOGLE_ICON} />
               </PressableButton>
               <PressableButton style={styles.socialIcon}>
                  <Image source={Images.APPLE_ICON} />
               </PressableButton>
               <PressableButton style={styles.socialIcon}>
                  <Image source={Images.FACEBOOK_ICON} />
               </PressableButton>
            </View>

            <PressableButton>
               <Text style={styles.guestText}>Enter as Guest</Text>
            </PressableButton>

          </View>
        </ScrollView>
    </SafeAreaView>
  );
};

export default SignInScreen;
