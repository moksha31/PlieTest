export enum Route {
  MAIN_TABS = 'MainTabs',
  SIGN_IN = 'SignIn',
  ACTIVITIES = 'Activities',
  SEARCH = 'Search',
  FAVOURITES = 'Favourites',
  PROFILE = 'Profile',
}
export type RouteName = keyof typeof Route;
