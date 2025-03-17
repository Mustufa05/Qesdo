import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {UserData} from '../../../Models/Auth/Common.Model';
import { RootState } from '@reduxjs/toolkit/query';

export type userDetailType = UserData;

export type userDataType = {
  isAuthenticated: boolean;
  token: string;
  data: userDetailType;
};
const initialState: userDataType = {
  isAuthenticated: false,
  token: '',
  data: '' as any,
};
const UserSlice = createSlice({
  name: 'userData',
  initialState,
  reducers: {
    logOut: state => {
      return (state = {...initialState});
    },
    setAuthenticaiton: (
      state,
      action: PayloadAction<userDataType['isAuthenticated']>,
    ) => {
      state.isAuthenticated = action.payload;
    },
    setUserData: (state, action: PayloadAction<userDataType['data']>) => {
      state.data = action.payload;
      if (action.payload) {
        // AddUserToCollection(action.payload);
      }
    },
    setToken: (state, action: PayloadAction<userDataType['token']>) => {
      state.token = action.payload;
    },
    updateAutoBanStatus: (
      state,
      action: PayloadAction<userDataType['data']>,
    ) => {
      state.data.autoBanCustomer = action.payload.autoBanCustomer;
      state.data.autoBanProvider = action.payload.autoBanProvider;
    },
  },
});

export default UserSlice.reducer;
export const userDataSelector = (state: RootState) => state.userData;

export const {
  logOut,
  setAuthenticaiton,
  setToken,
  setUserData,
  updateAutoBanStatus,
} = UserSlice.actions;
