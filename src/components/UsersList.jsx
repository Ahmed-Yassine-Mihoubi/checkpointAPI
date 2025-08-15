import axios from 'axios'
import React, { useEffect, useState } from 'react'
import User from './User'

const UsersList = () => {

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)


    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then(res=>{
            setUsers(res.data)
            setLoading(false)
        }
        )
    },[])
    if(loading) return <p className='text-center bg-yellow-300 text-red-700 p-3'>Loading Data ...</p>

  return (
    <div className='flex flex-wrap gap-6 justify-center items-center'>
        {
            users.map(user =>(
                <User user={user} key={user.id}/>
            ))
        }

    </div>
  )
}

export default UsersList