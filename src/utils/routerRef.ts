import { createNavigationContainerRef, StackActions, NavigatorScreenParams } from '@react-navigation/native';
import { AppStackParamList } from '@src/navigation/router.types';

export const routerRef = createNavigationContainerRef<AppStackParamList>();

// ─── Helper — params optional for undefined + nested navigators ───
type NavArgs<T extends keyof AppStackParamList> =
  AppStackParamList[T] extends undefined | void | NavigatorScreenParams<any>
    ? [name: T, params?: AppStackParamList[T]]
    : [name: T, params: AppStackParamList[T]];

// ─── Navigate ─────────────────────────────────────────────────────
export function navigate<T extends keyof AppStackParamList>(...args: NavArgs<T>) {
  const [name, params] = args;
  if (routerRef.isReady()) {
    routerRef.navigate(name as any, params as any);
  }
}

// ─── Reset ────────────────────────────────────────────────────────
export function reset<T extends keyof AppStackParamList>(...args: NavArgs<T>) {
  const [name, params] = args;
  if (routerRef.isReady()) {
    routerRef.reset({
      index: 0,
      routes: [{ name: name as any, params: params as any }],
    });
  }
}

// ─── Replace ──────────────────────────────────────────────────────
export function replace<T extends keyof AppStackParamList>(...args: NavArgs<T>) {
  const [name, params] = args;
  if (routerRef.isReady()) {
    routerRef.dispatch(StackActions.replace(name as any, params as any));
  }
}
