'use client'

import { useMutation, UseMutationOptions, UseMutationResult,
} from '@tanstack/react-query'
import { AxiosError } from 'axios'

// import useSnackbar from '@/helpers/hooks/useSnackbar'

type ApiError = {
  responseDesc?: string
}

export function useAppMutation< TData = unknown, TVariables = void, TContext = unknown>(
  options: UseMutationOptions<TData, AxiosError<ApiError>, TVariables, TContext> & {
    mutationFn: (
      variables: TVariables
    ) => Promise<TData>
  }
): UseMutationResult< TData, AxiosError<ApiError>, TVariables, TContext > {
  // const snackbar = useSnackbar()
  return useMutation({
    ...options,
    onError: (error, variables, onMutateResult, context) => {
      const status = error.response?.status
      if ([500, 502, 503, 504].includes(status || 0)) {
        // snackbar.error(
        //   'Server timeout. Please try again.'
        // )
        alert(
          'Server timeout. Please try again.'
        )
      } else {
        // snackbar.error(
        //   error.response?.data?.responseDesc ||
        //     error.message ||
        //     'Something went wrong.'
        // )
        alert( error.response?.data?.responseDesc || error.message || 'Something went wrong.')
      }
      options.onError?.(
        error,
        variables,
        onMutateResult,
        context
      )
    },
  })
}