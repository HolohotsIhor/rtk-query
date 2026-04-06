import { IPost } from "../model/Posts";

export type IRequestCreatePostApi = Pick<IPost, 'userId' | 'title' | 'body'>;