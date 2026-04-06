import type { ReactNode } from "react"

interface IShowShowLoaderProps {
  isLoading: boolean
}

export const useShowShowLoader = ({
  isLoading,
}: IShowShowLoaderProps): ReactNode | null => {
  if (isLoading) {
    return <div>Loading...</div>
  }
  return null
}