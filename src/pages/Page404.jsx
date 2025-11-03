import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Header from '../components/Header';

function Page404() {
  return (
    <>
      <Header />
      <div className='w-1vw flex justify-center items-center'>
        <DotLottieReact
          src="https://lottie.host/cb551158-0a6c-4ddc-a32a-b5ff9ad30f12/geB2pJoq93.lottie"
          loop
          className='w-[70%] mt-12'
          autoplay
        />
      </div>
    </>
  )
}

export default Page404