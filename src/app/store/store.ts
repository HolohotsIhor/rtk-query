import { configureStore, type Action, type ThunkAction } from "@reduxjs/toolkit"
import postApi from "../../entitites/posts/api/postApi"
import userApi from "../../entitites/user/api/userApi"

export const store = configureStore({
  reducer: {
    [postApi.reducerPath]: postApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([
    postApi.middleware,
    userApi.middleware,
  ]),
})


export type AppStore = typeof store
export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = AppStore["dispatch"]
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>
