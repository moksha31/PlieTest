import { StyleSheet } from 'react-native';
import { ColorScheme } from '@src/utils/colorPalette';
import { scaleHeight, scaleWidth } from '@src/utils';
import { Fonts } from '@src/assets';
import { TextSizes } from '@src/utils/typography';

export const activityListStyles = (theme: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1, 
      backgroundColor:'#F2F2F2'
    },

    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    header: {
      paddingTop: scaleHeight(60),
      paddingHorizontal: scaleWidth(35),
      backgroundColor: theme.backgroundColor,
    },

    headerTitle: {
      fontSize: TextSizes.size26,
      fontFamily:Fonts.GOTHICA1_MEDIUM,
      fontWeight:'700',
      color: '#000',
    },

    headerSub: {
      fontSize: TextSizes.size16,
      color: theme.placeholderColor,
      lineHeight:24,
      marginBottom:scaleHeight(20)
    },

    listContent: {
      paddingHorizontal: scaleWidth(15),
      paddingVertical: scaleHeight(23),
      marginTop:scaleHeight(10)
    },

    card: {
      flexDirection: 'row',
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: scaleHeight(10),
      marginBottom: scaleHeight(14),
      flex:1
    },

    cardImage: {
      width:scaleWidth(100),
      height:scaleHeight(100),
      borderRadius: 10,
      backgroundColor: '#eee',
    },
    cardRight:{
      flex:1,
      marginLeft:scaleWidth(10)
    },
    cardImagePlaceholder: {
      width: 70,
      height: 70,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#eee',
    },


    topRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    title: {
      fontSize: TextSizes.size16,
      fontWeight: '600',
      flex: 1,
      color: '#000',
    },

    middleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: scaleHeight(5),
    },

    date: {
      fontSize: TextSizes.size12,
      color: '#34A853',
      fontFamily:Fonts.GOTHICA1_MEDIUM,
      marginRight:scaleWidth(4)
    },

    price: {
      fontSize: TextSizes.size12,
      color: '#828282',
      marginTop: 2,
    },

    location: {
      fontSize: TextSizes.size12,
      color: '#828282',
      fontFamily:Fonts.GOTHICA1_REGULAR
    },

    bottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 6,
      flex:1
    },

    tagRow: {
      flexDirection: 'row',
      flex:1
    },

    tag: {
      backgroundColor: theme.lightBlue,
      borderRadius: 25,
      paddingHorizontal: 8,
      paddingVertical: 6,
      marginRight: 6,
    },

    tagText: {
      fontSize: TextSizes.size10,
      color: theme.textColor,
      fontFamily:Fonts.POPINS_MEDIUM
    },

    iconRow: {
      flexDirection: 'row',
      gap: 10,
    },

    errorText: {
      color: 'red',
    },

    retryBtn: {
      marginTop: 10,
      backgroundColor: '#21D393',
      paddingHorizontal: 20,
      paddingVertical: 8,
      borderRadius: 8,
    },

    retryText: {
      color: '#fff',
    },
  });
