import {} from 'react'
import assets from '../assets/assets'

interface ChatContainerProps {
  selectedUser: any;
  setSelectedUser: (user: any) => void;
}

const ChatContainer = ({selectedUser, setSelectedUser}: ChatContainerProps)=> {
  return selectedUser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
        
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img src={assets.profile_martin} alt="User Avatar" className='w-8 rounded-full ' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
            Martin Jhonson
            <span className='w-2 h-2 rounded-full bg-green-500'>Online</span>
        </p>
        <img onClick={() => setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7' />
        <img src={assets.help_icon} alt="" className='max-md:hidden max-w-5'/>
      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden'>
        <img src={assets.logo_icon} alt="" className='max-w-16' />
        <p className='text-lg font-medium trext-white'>Let's Chat</p>
    </div>
  )
}

export default ChatContainer
