'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <h1 className='text-3xl font-bold mb-4'>Something went wrong!</h1>
      <p className='text-gray-600 mb-6'>{error.message}</p>
      <button
        onClick={() => reset()}
        className='bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600'
      >
        Try again
      </button>
    </div>
  )
}
