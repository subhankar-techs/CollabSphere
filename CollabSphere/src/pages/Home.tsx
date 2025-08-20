import {} from 'react'
import RightSidebar from '../components/RightSidebar';
import Sidebar from '../components/Sidebar';
import ChatContainer from '../components/ChatContainer';

import {useState} from 'react';

const Home = () => {

    const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className='border w-full h-screen sm:px-[15%] sm:py-[5%]'>
      <div className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-[100%] grid grid-cols-1 relative ${selectedUser ? 'md:grid-cols-[1fr-1.5fr-1fr] xl:grid-cols-[1fr-2fr-1fr]' : 'md:grid-cols-2'}`}>
        <Sidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
        <ChatContainer selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
        <RightSidebar selectedUser={selectedUser} setSelectedUser={setSelectedUser} />
      </div>
    </div>
  )
}

export default Home;
