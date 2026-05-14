import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '@src/navigation/router.types';

/**
 * A custom hook to use the application-wide typed navigation object.
 * Use this instead of `useNavigation` to avoid repeating complex type definitions.
 * 
 * @example
 * const navigation = useRouterNavigation();
 * navigation.navigate(Route.SIGN_IN);
 */
export const useRouterNavigation = () => {
    return useNavigation<NativeStackNavigationProp<AppStackParamList>>();
};
