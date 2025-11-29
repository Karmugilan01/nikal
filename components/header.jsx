import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Header = () => {
  return (
    <>
        <nav className='fixed top-0 left-0 right-0 bg-gray-950/50 backdrop-blur-xl z-20 border-b border-gray-800/50 '>
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
                {/* Logo*/}
                <Link href={'/'} className='flex items-center'>
                  <Image src='/spott.png' alt='Nikal logo' width={500} height={500} className='w-full h-11' priority/>
                </Link>

                {/* Search & Location - Desktop Only */}

                {/* Right Side Actions */}
            </div>

            {/* Mobile Search & Location - Below Header */}
        </nav>
    </>
  )
}

export default Header;