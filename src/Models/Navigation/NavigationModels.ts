import {RouteProp} from '@react-navigation/native';
import {
  StackNavigationOptions,
  StackNavigationProp,
} from '@react-navigation/stack';
import {ImageSourcePropType} from 'react-native';
// import {BottomTabNavigationOptions} from '@react-navigation/bottom-tabs';
// import {AdminUsersListType} from '../Auth/AdminUsers.Model';
// import {TicketListType} from '../Auth/Ticket.Model';
// import {CustomerList, CustomerProfile} from '../Auth/Customer.Model';
// import {
//   ProviderApprovedBannedListType,
//   ProviderPendingDeniedListType,
//   ProviderProfileType,
// } from '../Providers/Provider.Model';
// import {GroupDetailType} from '../Auth/adminMessage.Model';

export type AuthStackParamsList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword:undefined;
  Completeprofile:undefined;
  Sport:undefined;
  Eating:undefined;
  Games:undefined;
  SpareTime:undefined;
  Activities:undefined;
  Spirituality:undefined;
  WelcomeScreen:undefined;
};

export type MainStackParamsList = {
  BottomTab: undefined;
  Details:undefined;
  Setting:undefined;
  Editprofile:undefined;
  Mypost:undefined;
  Notification:undefined;
  CustomerService:undefined;
  GroupChatList:undefined;
  
};

export type BottomTabStackParamsList = {
  Home: undefined;
  Map: undefined;
  Chat: undefined;
  Post: undefined;
  Profile: undefined;
};

export type RootStackParamsList = AuthStackParamsList & MainStackParamsList;

export type ScreenTypes = {
  name: keyof RootStackParamsList;
  title: keyof RootStackParamsList;
  Component: React.FC<any>;
  options?: StackNavigationOptions;
}[];

export type BottomTabsScreenTypes = {
  name: keyof BottomTabStackParamsList;
  title: keyof BottomTabStackParamsList;
  Component: React.FC<any>;
//   options?: BottomTabNavigationOptions;
  icons: ImageSourcePropType[];
}[];

export interface NavigationProps<
  T extends keyof RootStackParamsList | keyof BottomTabStackParamsList,
> {
  navigation: StackNavigationProp<
    RootStackParamsList & BottomTabStackParamsList,
    T
  >;
  route: RouteProp<RootStackParamsList & BottomTabStackParamsList, T>;
}
