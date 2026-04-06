import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { IPost } from '../model/Posts'
import { IRequestCreatePostApi } from './types';

enum TAGS {
  POST = 'POST',
}

const postApi = createApi({
  reducerPath: 'postApi',
  tagTypes: [TAGS.POST],
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
  }),
  endpoints: (builder) => ({
    getPosts: builder.query<IPost[], void>({
      query: () => 'posts',
      providesTags: [TAGS.POST],
    }),
    createPost: builder.mutation<IPost, IRequestCreatePostApi>({
      query: (post) => ({
        url: 'posts',
        method: 'POST',
        body: post,
      }),
      invalidatesTags: [TAGS.POST],
    }),
  }),
})

export const {
    useGetPostsQuery,
    useCreatePostMutation,
} = postApi;

export default postApi;