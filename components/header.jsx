"use client";
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button';
import {
  SignInButton,
  UserButton,
} from '@clerk/nextjs'
import { Authenticated,Unauthenticated } from 'convex/react';
import { BarLoader } from 'react-spinners';
import { useStoreUser } from '@/hooks/user-store-user';
import { Building, Plus, Ticket } from 'lucide-react';
 
const Header = () => {

  const {isLoading} = useStoreUser();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  return (
    <>
        <nav className='fixed top-0 left-0 right-0 bg-gray-950/50 backdrop-blur-xl z-20 border-b border-gray-800/50 '>
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
                {/* Logo*/}
                <Link href={'/'} className='flex items-center relative overflow-visible'>
                  {/* Keep the image layout size small so the nav's height doesn't change
                      Then visually enlarge it using CSS transform (which doesn't affect layout)
                      width/height match the displayed base size (48px = h-12) */}
                  <Image
                    src='/NNN.png'
                    alt='Nikal logo'
                      width={200}
                      height={200}
                      quality={75}
                      className='h-12 w-auto transform scale-250 origin-left -translate-y-1'
                    priority
                  />
                </Link>

                {/* Search & Location - Desktop Only */}

                {/* Right Side Actions */}
                <div className='flex items-center'>

                  <Button variant={"ghost"} size="sm" onClick={() => setShowUpgradeModal(true)}>Pricing</Button>                  
                  
                  <Button variant={"ghost"} size="sm" asChild className={"mr-2"}>
                    <Link href="/explore">Explore</Link>
                  </Button>                  <Authenticated>
                    <Button size="sm" asChild className={"flex gap-2 mr-4"}>
                      <Link href="/create-event">
                      <Plus className="w-4 h-4"/>
                      <span className='hidden sm:inline'>Create Event</span>                     
                      </Link>
                    </Button>
                    <UserButton>
                      <UserButton.MenuItems>
                        <UserButton.Link 
                          label="My Tickets"
                          labelIcon={<Ticket size={16}/>}
                          href='/my-tickets'
                        />  

                        <UserButton.Link 
                          label="My Events"
                          labelIcon={<Building size={16}/>}
                          href='/my-events'
                        /> 
                        <UserButton.Action label='manageAccount'/>
                      </UserButton.MenuItems>
                    </UserButton> 
                  </Authenticated>

                  <Unauthenticated>
                    <SignInButton mode="modal">
                      <Button size='sm' >Sign In</Button>
                    </SignInButton>  
                  </Unauthenticated>
                </div>
            </div>

            {/* Mobile Search & Location - Below Header */}

            {/* Loader */}
            {isLoading && (<div className='absolute bottom-0 left-0 w-full'>
              <BarLoader width={'100%'} color='#730F8C'/>
            </div>)}
        </nav>
    </>
  )
}

export default Header;