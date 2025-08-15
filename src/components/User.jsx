import React from 'react'

const User = ({user}) => {
  return (
    <div className='flex flex-col gap-3 border-2 border-gray-700 p-6 rounded-2xl hover:bg-gray-300 w-72'>
        <p className='text-xl text-blue-900 '>{user.name}</p>
        <p className='text-xl text-blue-900 '>{user.email}</p>
        <p className='text-xl text-blue-900 '>{user.phone}</p>
        <p className='text-xl text-blue-900 '>{user.address.city}</p>
    </div>
  )
}

export default User