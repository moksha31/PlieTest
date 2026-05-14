import { StyleSheet, Dimensions } from 'react-native';
import { ColorScheme } from '@src/utils/colorPalette';
import { Fonts } from '@src/assets';
import { TextSizes } from '@src/utils/typography';
import { scaleHeight, scaleWidth } from '@src/utils';

const { height } = Dimensions.get('window');

export const signInStyles = (theme: ColorScheme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.backgroundColor },
    topSection: {
      backgroundColor: `#00000020`,
      alignItems: 'center',
      paddingBottom: scaleHeight(68)
    },
    logoText: {
      fontSize: TextSizes.size72,
      color: theme.textColor,
      fontFamily: Fonts.COMFORTAA_REGULAR,
      letterSpacing: -1.5,
      marginTop: scaleHeight(59),
      marginBottom: scaleHeight(112),
    },
    formSection: {
      paddingTop: scaleHeight(23),
      backgroundColor: theme.backgroundColor,
    },
    label: {
      fontSize: TextSizes.size14,
      color: theme.textColor,
      marginBottom: scaleHeight(4),
      marginTop: scaleHeight(15),
      fontFamily: Fonts.ROBOTO_REGULAR,
      lineHeight: 24,
      marginHorizontal: scaleWidth(46)

    },
    inputContainer: {
      backgroundColor: theme.backgroundColor,
      marginHorizontal: scaleWidth(46),
      borderRadius: 4,
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 4,
    },
    input: {
      paddingHorizontal: scaleWidth(12),
      paddingVertical: scaleHeight(10),
      color: theme.textColor,
      fontSize: TextSizes.size14
    },
    forgotPassword: {
      alignSelf: 'flex-end',
      marginTop: scaleHeight(8),
      marginRight: scaleWidth(46)
    },
    forgotText: {
      color: theme.placeholderColor,
      fontSize: TextSizes.size12
    },
    loginBtn: {
      alignSelf: 'flex-end',
      height: scaleHeight(35),
      width: scaleWidth(98),
      marginTop: scaleHeight(27),
      marginRight: scaleWidth(50),
      borderRadius: 4,
      backgroundColor: theme.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    loginBtnText: {
      color: '#FFFFFF',
      fontSize: TextSizes.size16,
      fontFamily: Fonts.ROBOTO_MEDIUM,
    },
    memberText: {
      alignSelf: 'flex-end',
      marginTop: scaleHeight(15),
      fontSize: TextSizes.size12,
      color: '#000000',
      marginRight: scaleWidth(46),
    },
    signUpLink: {
      alignSelf: 'flex-end',
      textDecorationLine: 'underline',
      color: '#000000'
    },
    socialDivider: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: scaleHeight(64),
      marginBottom: scaleHeight(39),
      paddingHorizontal: scaleWidth(36),
    },
    line: {
      flex: 1,
      height: 1,
      backgroundColor: '#4f4f4f70'
    },
    socialText: {
      marginHorizontal: scaleWidth(5),
      color: theme.Grey2,
      fontSize: TextSizes.size12
    },
    socialRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 12,
      marginHorizontal: scaleWidth(39),
      marginBottom: scaleHeight(54)
    },
    socialIcon: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    guestText: {
      textAlign: 'right',
      marginRight: scaleWidth(8),
      color: '#828282',
      fontSize: 13,
    }
  });
