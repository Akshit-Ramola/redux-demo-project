import React from 'react'
import {useDispatch} from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({item}) => {
    const dispatch = useDispatch()

    const removeFromCollection = (item)=> {
        dispatch(removeCollection(item))
        dispatch(removeToast())
    }
  return (
    <div className='w-[18vw] relative h-80 bg-white rounded-xl overflow-hidden'>
        <a target='_blank' className='h-full' href={item.url}>
            {item.type == 'photo'?<img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
            {item.type == 'video'?<video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video> : ''}
            {item.type == 'gif'?<img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
        </a>
        <div id='b' className='flex justify-between gap-3 items-center w-full px-4 py-5 absolute bottom-0 text-white'>
            <h2 className='text-lg font-semibold h-14 overflow-hidden capitalize'>{item.title}</h2>
            <button 
            onClick={()=> {
                removeFromCollection(item)
            }}
            className='bg-indigo-600 active:scale-95 text-white cursor-pointer rounded px-3 py-1'>
                Remove
            </button>
        </div>
    </div>
  )
}

export default CollectionCard
