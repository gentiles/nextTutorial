import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div>
      <h1 className='text-7xl'>About page</h1>
      <Link href='/'>back to homepage</Link>
    </div>
  )
}

export default page
