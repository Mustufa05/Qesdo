import {combineReducers} from '@reduxjs/toolkit';
import UserSlice from '../Data/Auth/AuthSlice';

const rootReducer = combineReducers({
  userData: UserSlice,
});

export default rootReducer;
