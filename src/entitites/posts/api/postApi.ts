import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IPost } from '../model/Posts'
import { IRequestCreatePostApi } from './types';

const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  endpoints: (builder) => ({
    getPosts: builder.query<IPost[], void>({
      query: () => 'posts',
    }),
    createPost: builder.mutation<IPost, IRequestCreatePostApi>({
      query: (post) => ({
        url: 'posts',
        method: 'POST',
        body: post,
      }),
    }),
  }),
})

export const {
    useGetPostsQuery,
    useCreatePostMutation,
} = postApi;

export default postApi;