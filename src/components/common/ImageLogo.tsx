import React from 'react';
import Image from 'next/image';

const ImageLogo: React.FC = () => {
  return (
    <div className="backdrop-blur-md rounded-full p-2 shadow-lg bg-gradient-to-br from-black-100 via-black-150 to-black-200 border border-white/20">
      <Image
        src="/images/image.png"
        alt="Nav"
        width={100}
        height={40}
        className="w-25 h-10 object-contain rounded-full"
        priority
      />
    </div>
  );
};

export default ImageLogo;
