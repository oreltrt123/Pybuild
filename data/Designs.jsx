// @/data/Designs.js - Reusable React components converted from provided HTML/CSS designs.
// All components preserve exact design, animations, and behavior. Use Tailwind for simple styles, inline styles/CSS for complex.
// Import in other files: import Designs from './components/Designs'; then <Designs.ButtonSave>Save Post</Designs.ButtonSave>
// Add required CSS to /styles/globals.css for animations (e.g., @keyframes). Fonts via index.html Google Fonts link if needed.
// Components are customizable via props (e.g., className, styleOverrides, children).

import React, { useState } from 'react';

// 1. ButtonSave (Button 1)
export const ButtonSave = ({ children = 'Save Post', onClick, className = '', ...props }) => (
  <button
    title="Save"
    className={`cursor-pointer flex items-center fill-lime-400 bg-lime-950 hover:bg-lime-900 active:border active:border-lime-400 rounded-md duration-100 p-2 ${className}`}
    onClick={onClick}
    {...props}
  >
    <svg viewBox="0 -0.5 25 25" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
      <path
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="1.5"
        d="M18.507 19.853V6.034C18.5116 5.49905 18.3034 4.98422 17.9283 4.60277C17.5532 4.22131 17.042 4.00449 16.507 4H8.50705C7.9721 4.00449 7.46085 4.22131 7.08577 4.60277C6.7107 4.98422 6.50252 5.49905 6.50705 6.034V19.853C6.45951 20.252 6.65541 20.6407 7.00441 20.8399C7.35342 21.039 7.78773 21.0099 8.10705 20.766L11.907 17.485C12.2496 17.1758 12.7705 17.1758 13.113 17.485L16.9071 20.767C17.2265 21.0111 17.6611 21.0402 18.0102 20.8407C18.3593 20.6413 18.5551 20.2522 18.507 19.853Z"
        clipRule="evenodd"
        fillRule="evenodd"
      />
    </svg>
    <span className="text-sm text-lime-400 font-bold pr-1">{children}</span>
  </button>
);

// 2. SocialButtons (Social media button)
export const SocialButtons = ({ className = '' }) => (
  <>
    <svg width="0" height="0" style={{ position: 'absolute' }}>
      <defs>
        <clipPath id="squircleClip" clipPathUnits="objectBoundingBox">
          <path d="M 0,0.5 C 0,0 0,0 0.5,0 S 1,0 1,0.5 1,1 0.5,1 0,1 0,0.5" />
        </clipPath>
      </defs>
    </svg>
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl" />
      <div className="relative flex items-end gap-x-2 p-2">
        <div className="relative">
          <div
            style={{ clipPath: 'url(#squircleClip)' }}
            className="w-14 h-14 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center shadow-lg border border-gray-600/50 cursor-pointer transform transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </div>
        </div>
        <div className="relative">
          <div
            style={{ clipPath: 'url(#squircleClip)' }}
            className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg border border-blue-500/50 cursor-pointer transform transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </div>
        </div>
        <div className="relative">
          <div
            style={{ clipPath: 'url(#squircleClip)' }}
            className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-lg border border-red-500/50 cursor-pointer transform transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>
        </div>
        <div className="relative">
          <div
            style={{ clipPath: 'url(#squircleClip)' }}
            className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl flex items-center justify-center shadow-lg border border-indigo-500/50 cursor-pointer transform transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-2xl"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </>
);

// 3. ButtonSkew (Button UI)
export const ButtonSkew = ({ children = 'Button', onClick, className = '' }) => (
  <button
    className={`btn ${className}`}
    onClick={onClick}
    style={{
      width: '6.5em',
      height: '2.3em',
      margin: '0.5em',
      background: 'black',
      color: 'white',
      border: 'none',
      borderRadius: '0.625em',
      fontSize: '20px',
      fontWeight: 'bold',
      cursor: 'pointer',
      position: 'relative',
      zIndex: 1,
      overflow: 'hidden',
    }}
    onMouseEnter={(e) => {
      e.target.style.color = 'black';
      const after = e.target.querySelector('::after') || document.createElement('div');
      after.style.cssText = `
        content: "";
        background: white;
        position: absolute;
        z-index: -1;
        left: -20%;
        right: -20%;
        top: 0;
        bottom: 0;
        transform: skewX(-45deg) scale(0, 1);
        transition: all 0.5s;
      `;
      e.target.appendChild(after);
      after.style.transform = 'skewX(-45deg) scale(1, 1)';
    }}
    {...{ children }}
  >
    {children}
  </button>
);

// Note: Skew effect uses pseudo-element simulation via JS for React compatibility.

// 4. Button3D
export const Button3D = ({ children = 'Button', onClick, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);
  return (
    <button
      className={`focus:outline-none ${className}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        width: '150px',
        height: '50px',
        backgroundImage: 'linear-gradient(to top, #D8D9DB 0%, #fff 80%, #FDFDFD 100%)',
        borderRadius: '30px',
        border: '1px solid #8F9092',
        transition: 'all 0.2s ease',
        fontFamily: '"Source Sans Pro", sans-serif',
        fontSize: '14px',
        fontWeight: '600',
        color: '#606060',
        textShadow: '0 1px #fff',
        boxShadow: isHovered
          ? '0 4px 3px 1px #FCFCFC, 0 6px 8px #D6D7D9, 0 -4px 4px #CECFD1, 0 -6px 4px #FEFEFE, inset 0 0 3px 3px #CECFD1'
          : isActive
          ? '0 4px 3px 1px #FCFCFC, 0 6px 8px #D6D7D9, 0 -4px 4px #CECFD1, 0 -6px 4px #FEFEFE, inset 0 0 5px 3px #999, inset 0 0 30px #aaa'
          : undefined,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// 5. CardEthereum (Card 1)
export const CardEthereum = ({ title = 'Ethereum', subtitle = 'Cryptocurrency', price = '1.654,34€', className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className={`card ${className}`}
      style={{
        width: '195px',
        height: '285px',
        background: '#313131',
        borderRadius: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        transition: '0.2s ease-in-out',
        transform: isHovered ? 'scale(1.04) rotate(-1deg)' : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <svg
        className="img"
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        width="100%"
        height="100%"
        version="1.1"
        shapeRendering="geometricPrecision"
        textRendering="geometricPrecision"
        imageRendering="optimizeQuality"
        fillRule="evenodd"
        clipRule="evenodd"
        viewBox="0 0 784.37 1277.39"
        style={{
          height: isHovered ? '65%' : '30%',
          position: 'absolute',
          transition: '0.2s ease-in-out',
          zIndex: 1,
          filter: isHovered ? 'blur(7px)' : 'none',
          animation: isHovered ? 'anim 3s infinite' : 'none',
        }}
      >
        <g id="Layer_x0020_1">
          <metadata id="CorelCorpID_0Corel-Layer" />
          <g id="_1421394342400">
            <g>
              <polygon fill="#343434" fillRule="nonzero" points="392.07,0 383.5,29.11 383.5,873.74 392.07,882.29 784.13,650.54" />
              <polygon fill="#8C8C8C" fillRule="nonzero" points="392.07,0 -0,650.54 392.07,882.29 392.07,472.33" />
              <polygon fill="#3C3C3B" fillRule="nonzero" points="392.07,956.52 387.24,962.41 387.24,1263.28 392.07,1277.38 784.37,724.89" />
              <polygon fill="#8C8C8C" fillRule="nonzero" points="392.07,1277.38 392.07,956.52 -0,724.89" />
              <polygon fill="#141414" fillRule="nonzero" points="392.07,882.29 784.13,650.54 392.07,472.33" />
              <polygon fill="#393939" fillRule="nonzero" points="0,650.54 392.07,882.29 392.07,472.33" />
            </g>
          </g>
        </g>
      </svg>
      <div
        className="textBox"
        style={{
          opacity: isHovered ? 1 : 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '15px',
          transition: '0.2s ease-in-out',
          zIndex: 2,
        }}
      >
        <p className="text head" style={{ fontWeight: 'bold', fontSize: '20px' }}>{title}</p>
        <span style={{ fontSize: '12px', color: 'lightgrey' }}>{subtitle}</span>
        <p className="text price" style={{ fontWeight: 'bold', fontSize: '17px' }}>{price}</p>
      </div>
    </div>
  );
};

// Add to globals.css: @keyframes anim { 0% { transform: translateY(0); } 50% { transform: translateY(-20px); } 100% { transform: translateY(0); } }

// 6. CardBlob (Card 2)
export const CardBlob = ({ className = '', children }) => (
  <div
    className={`card ${className}`}
    style={{
      position: 'relative',
      width: '200px',
      height: '250px',
      borderRadius: '14px',
      zIndex: 1111,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '20px 20px 60px #bebebe, -20px -20px 60px #ffffff',
    }}
  >
    <div
      className="bg"
      style={{
        position: 'absolute',
        top: '5px',
        left: '5px',
        width: '190px',
        height: '240px',
        zIndex: 2,
        background: 'rgba(255, 255, 255, .95)',
        backdropFilter: 'blur(24px)',
        borderRadius: '10px',
        overflow: 'hidden',
        outline: '2px solid white',
      }}
    />
    <div
      className="blob"
      style={{
        position: 'absolute',
        zIndex: 1,
        top: '50%',
        left: '50%',
        width: '150px',
        height: '150px',
        borderRadius: '50%',
        backgroundColor: '#ff0000',
        opacity: 1,
        filter: 'blur(12px)',
        animation: 'blob-bounce 5s infinite ease',
      }}
    />
    {children}
  </div>
);

// Add to globals.css: @keyframes blob-bounce { 0% { transform: translate(-100%, -100%) translate3d(0, 0, 0); } 25% { transform: translate(-100%, -100%) translate3d(100%, 0, 0); } 50% { transform: translate(-100%, -100%) translate3d(100%, 100%, 0); } 75% { transform: translate(-100%, -100%) translate3d(0, 100%, 0); } 100% { transform: translate(-100%, -100%) translate3d(0, 0, 0); } }

// 7. NotificationCard
export const NotificationCard = ({ title = 'Clans of Clash', time = '12 min ago', message = 'Xhattmahs is not attacking your base!', className = '' }) => (
  <div
    className={`card ${className}`}
    style={{
      width: '100%',
      maxWidth: '290px',
      height: '70px',
      background: '#353535',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'left',
      backdropFilter: 'blur(10px)',
      transition: '0.5s ease-in-out',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
  >
    <div
      className="img"
      style={{
        width: '50px',
        height: '50px',
        marginLeft: '10px',
        borderRadius: '10px',
        background: 'linear-gradient(#d7cfcf, #9198e5)',
        transition: '0.5s ease-in-out',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'linear-gradient(#9198e5, #712020)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'linear-gradient(#d7cfcf, #9198e5)')}
    />
    <div
      className="textBox"
      style={{
        width: 'calc(100% - 90px)',
        marginLeft: '10px',
        color: 'white',
        fontFamily: "'Poppins' sans-serif",
      }}
    >
      <div className="textContent" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p className="h1" style={{ fontSize: '16px', fontWeight: 'bold' }}>{title}</p>
        <span className="span" style={{ fontSize: '10px' }}>{time}</span>
      </div>
      <p className="p" style={{ fontSize: '12px', fontWeight: 'lighter' }}>{message}</p>
    </div>
  </div>
);

// 8. InputSearch (Input 1)
export const InputSearch = ({ placeholder = 'Type here...', value, onChange, className = '' }) => {
  const [isValid, setIsValid] = useState(false);
  return (
    <label className={`search-label ${className}`} style={{ display: 'flex', alignItems: 'center', boxSizing: 'border-box', position: 'relative', border: '1px solid transparent', borderRadius: '12px', overflow: 'hidden', background: '#3D3D3D', padding: '9px', cursor: 'text' }}>
      <input
        type="text"
        name="text"
        className="input"
        required
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e);
          setIsValid(e.target.value.trim() !== '');
        }}
        style={{
          outline: 'none',
          width: isValid ? 'calc(100% - 22px)' : '100%',
          border: 'none',
          background: 'none',
          color: 'rgb(162, 162, 162)',
          transform: isValid ? 'translateX(20px)' : 'none',
        }}
      />
      <kbd className="slash-icon" style={{ display: isValid ? 'none' : 'block', right: '7px', border: '1px solid #393838', background: 'linear-gradient(-225deg, #343434, #6d6d6d)', borderRadius: '3px', textAlign: 'center', boxShadow: 'inset 0 -2px 0 0 #3f3f3f, inset 0 0 1px 1px rgb(94, 93, 93), 0 1px 2px 1px rgba(28, 28, 29, 0.4)', cursor: 'pointer', fontSize: '12px', width: '15px' }}>
        /
      </kbd>
      <svg
        className="search-icon"
        xmlns="http://www.w3.org/2000/svg"
        version="1.1"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        width="512"
        height="512"
        x="0"
        y="0"
        viewBox="0 0 56.966 56.966"
        style={{ display: isValid ? 'block' : 'none', width: '12px', height: 'auto', position: 'absolute', color: '#7e7e7e' }}
      >
        <g>
          <path
            d="M55.146 51.887 41.588 37.786A22.926 22.926 0 0 0 46.984 23c0-12.682-10.318-23-23-23s-23 10.318-23 23 10.318 23 23 23c4.761 0 9.298-1.436 13.177-4.162l13.661 14.208c.571.593 1.339.92 2.162.92.779 0 1.518-.297 2.079-.837a3.004 3.004 0 0 0 .083-4.242zM23.984 6c9.374 0 17 7.626 17 17s-7.626 17-17 17-17-7.626-17-17 7.626-17 17-17z"
            fill="currentColor"
            dataOriginal="#000000"
          />
        </g>
      </svg>
    </label>
  );
};

// Add to globals.css: .search-label:hover { border-color: gray; } .search-label:focus-within { background: #464646; border-color: gray; } .slash-icon:active { box-shadow: inset 0 1px 0 0 #3f3f3f, inset 0 0 1px 1px rgb(94, 93, 93), 0 1px 2px 0 rgba(28, 28, 29, 0.4); text-shadow: 0 1px 0 #7e7e7e; color: transparent; }

// 9. InputAIChat
export const InputAIChat = ({ placeholder = 'Message...', value, onChange, onFileChange }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const fileInputRef = React.useRef(null);
  return (
    <div
      className="messageBox"
      style={{
        width: 'fit-content',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2d2d2d',
        padding: '0 15px',
        borderRadius: '10px',
        border: '1px solid rgb(63, 63, 63)',
      }}
    >
      <div
        className="fileUploadWrapper"
        style={{ width: 'fit-content', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial, Helvetica, sans-serif' }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <label htmlFor="file" style={{ cursor: 'pointer', width: 'fit-content', height: 'fit-content', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 337 337"
            style={{ height: '18px' }}
          >
            <circle strokeWidth="20" stroke="#6c6c6c" fill="none" r="158.5" cy="168.5" cx="168.5" />
            <path strokeLinecap="round" strokeWidth="25" stroke="#6c6c6c" d="M167.759 79V259" />
            <path strokeLinecap="round" strokeWidth="25" stroke="#6c6c6c" d="M79 167.138H259" />
          </svg>
          {showTooltip && (
            <span
              className="tooltip"
              style={{
                position: 'absolute',
                top: '-40px',
                display: 'block',
                opacity: 1,
                color: 'white',
                fontSize: '10px',
                textWrap: 'nowrap',
                backgroundColor: '#000',
                padding: '6px 10px',
                border: '1px solid #3c3c3c',
                borderRadius: '5px',
                boxShadow: '0px 5px 10px rgba(0, 0, 0, 0.596)',
                transition: 'all 0.3s',
              }}
            >
              Add an image
            </span>
          )}
        </label>
        <input
          type="file"
          id="file"
          name="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          onChange={onFileChange}
        />
      </div>
      <input
        required
        placeholder={placeholder}
        type="text"
        id="messageInput"
        value={value}
        onChange={onChange}
        style={{
          width: '200px',
          height: '100%',
          backgroundColor: 'transparent',
          outline: 'none',
          border: 'none',
          paddingLeft: '10px',
          color: 'white',
        }}
      />
      <button
        id="sendButton"
        style={{
          width: 'fit-content',
          height: '100%',
          backgroundColor: 'transparent',
          outline: 'none',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 664 663"
          style={{ height: '18px', transition: 'all 0.3s' }}
        >
          <path
            fill="none"
            d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
          />
          <path
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="33.67"
            stroke={value.trim() ? '#fff' : '#6c6c6c'}
            d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"
          />
        </svg>
      </button>
    </div>
  );
};

// Add to globals.css: .messageBox:focus-within { border: 1px solid rgb(110, 110, 110); } .fileUploadWrapper label:hover svg path { stroke: #fff; } .fileUploadWrapper label:hover svg circle { stroke: #fff; fill: #3c3c3c; } #messageInput:focus ~ #sendButton svg path, #messageInput:valid ~ #sendButton svg path { fill: #3c3c3c; stroke: white; } #sendButton:hover svg path { fill: #3c3c3c; stroke: white; }

// 10. InputNewsletter (Input contant US)
export const InputNewsletter = ({ placeholder = 'info@gmail.com', value, onChange, onSubscribe }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className="input-wrapper"
      style={{
        width: 'fit-content',
        height: '45px',
        borderRadius: '20px',
        padding: '5px',
        boxSizing: 'content-box',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#292524',
      }}
    >
      <svg
        className="icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        style={{ width: '30px', fill: 'rgb(255, 255, 255)', marginLeft: '8px', transition: 'all 0.3s' }}
        onMouseDown={() => document.querySelector('.input-wrapper').style.transform = 'scale(1.3)'} // Simulate active on wrapper
      >
        <g dataName="Layer 2">
          <g dataName="inbox">
            <rect width="24" height="24" transform="rotate(180 12 12)" opacity="0" />
            <path d="M20.79 11.34l-3.34-6.68A3 3 0 0 0 14.76 3H9.24a3 3 0 0 0-2.69 1.66l-3.34 6.68a2 2 0 0 0-.21.9V18a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-5.76a2 2 0 0 0-.21-.9zM8.34 5.55a1 1 0 0 1 .9-.55h5.52a1 1 0 0 1 .9.55L18.38 11H16a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1H5.62z" />
          </g>
        </g>
      </svg>
      <input
        type="text"
        name="text"
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          maxWidth: '170px',
          height: '100%',
          border: 'none',
          outline: 'none',
          paddingLeft: '15px',
          backgroundColor: '#292524',
          color: 'white',
          fontSize: '1em',
        }}
      />
      <button
        className="Subscribe-btn"
        style={{
          height: '100%',
          width: '95px',
          border: 'none',
          borderRadius: '15px',
          color: isHovered ? 'white' : 'rgb(0, 0, 0)',
          cursor: 'pointer',
          backgroundColor: '#ffffff',
          fontWeight: '500',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transition: 'all 0.3s',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onSubscribe}
        onMouseDown={() => (document.querySelector('.Subscribe-btn').style.transform = 'scale(0.9)')}
      >
        <svg
          className="arrow"
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="10"
          viewBox="0 0 38 15"
          style={{ position: 'absolute', marginRight: isHovered ? '0' : '150px', transition: 'all 0.3s', animation: isHovered ? 'jello-vertical 0.9s both' : 'none', transformOrigin: 'right' }}
        >
          <path d="M10 7.519l-.939-.344h0l.939.344zm14.386-1.205l-.981-.192.981.192zm1.276 5.509l.537.843.148-.094.107-.139-.792-.611zm4.819-4.304l-.385-.923h0l.385.923zm7.227.707a1 1 0 0 0 0-1.414L31.343.448a1 1 0 0 0-1.414 0 1 1 0 0 0 0 1.414l5.657 5.657-5.657 5.657a1 1 0 0 0 1.414 1.414l6.364-6.364zM1 7.519l.554.833.029-.019.094-.061.361-.23 1.277-.77c1.054-.609 2.397-1.32 3.629-1.787.617-.234 1.17-.392 1.623-.455.477-.066.707-.008.788.034.025.013.031.021.039.034a.56.56 0 0 1 .058.235c.029.327-.047.906-.39 1.842l1.878.689c.383-1.044.571-1.949.505-2.705-.072-.815-.45-1.493-1.16-1.865-.627-.329-1.358-.332-1.993-.244-.659.092-1.367.305-2.056.566-1.381.523-2.833 1.297-3.921 1.925l-1.341.808-.385.245-.104.068-.028.018c-.011.007-.011.007.543.84zm8.061-.344c-.198.54-.328 1.038-.36 1.484-.032.441.024.94.325 1.364.319.45.786.64 1.21.697.403.054.824-.001 1.21-.09.775-.179 1.694-.566 2.633-1.014l3.023-1.554c2.115-1.122 4.107-2.168 5.476-2.524.329-.086.573-.117.742-.115s.195.038.161.014c-.15-.105.085-.139-.076.685l1.963.384c.192-.98.152-2.083-.74-2.707-.405-.283-.868-.37-1.28-.376s-.849.069-1.274.179c-1.65.43-3.888 1.621-5.909 2.693l-2.948 1.517c-.92.439-1.673.743-2.221.87-.276.064-.429.065-.492.057-.043-.006.066.003.155.127.07.099.024.131.038-.063.014-.187.078-.49.243-.94l-1.878-.689zm14.343-1.053c-.361 1.844-.474 3.185-.413 4.161.059.95.294 1.72.811 2.215.567.544 1.242.546 1.664.459a2.34 2.34 0 0 0 .502-.167l.15-.076.049-.028.018-.011c.013-.008.013-.008-.524-.852l-.536-.844.019-.012c-.038.018-.064.027-.084.032-.037.008.053-.013.125.056.021.02-.151-.135-.198-.895-.046-.734.034-1.887.38-3.652l-1.963-.384zm2.257 5.701l.791.611.024-.031.08-.101.311-.377 1.093-1.213c.922-.954 2.005-1.894 2.904-2.27l-.771-1.846c-1.31.547-2.637 1.758-3.572 2.725l-1.184 1.314-.341.414-.093.117-.025.032c-.01.013-.01.013.781.624zm5.204-3.381c.989-.413 1.791-.42 2.697-.307.871.108 2.083.385 3.437.385v-2c-1.197 0-2.041-.226-3.19-.369-1.114-.139-2.297-.146-3.715.447l.771 1.846z" />
        </svg>
        Subscribe
      </button>
    </div>
  );
};

// Add to globals.css: @keyframes jello-vertical { 0% { transform: scale3d(1, 1, 1); } 30% { transform: scale3d(0.75, 1.25, 1); } 40% { transform: scale3d(1.25, 0.75, 1); } 50% { transform: scale3d(0.85, 1.15, 1); } 65% { transform: scale3d(1.05, 0.95, 1); } 75% { transform: scale3d(0.95, 1.05, 1); } 100% { transform: scale3d(1, 1, 1); } } .input:-webkit-autofill { -webkit-box-shadow: 0 0 0px 1000px #292524 inset; -webkit-text-fill-color: #ffffff; }

// 11. LoaderBrowser (Loader 1)
export const LoaderBrowser = ({ className = '' }) => (
  <div className={`main-container ${className}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', width: '100%', overflow: 'hidden' }}>
    <div className="loader" style={{ width: '100%', height: '100%' }}>
      <svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="traceGradient1" x1="250" y1="120" x2="100" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="traceGradient2" x1="650" y1="120" x2="800" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="traceGradient3" x1="250" y1="380" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="traceGradient4" x1="650" y1="120" x2="500" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00ccff" stopOpacity="1" />
            <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <g id="grid">
          <g>
            {[...Array(16)].map((_, i) => (
              <line key={i} x1={i * 100} y1="0" x2={i * 100} y2="100%" className="grid-line" />
            ))}
          </g>
          <g>
            {[...Array(8)].map((_, i) => (
              <line key={i} x1="0" y1={(i + 1) * 100} x2="100%" y2={(i + 1) * 100} className="grid-line" />
            ))}
          </g>
        </g>
        <g id="browser" transform="translate(0, 200)">
          <rect x="250" y="120" width="400" height="260" rx="8" ry="8" className="browser-frame" />
          <rect x="250" y="120" width="400" height="30" rx="8" ry="8" className="browser-top" />
          <text x="294" y="140" textAnchor="middle" className="loading-text">
            Loading...
          </text>
          <rect x="270" y="160" width="360" height="20" className="skeleton" />
          <rect x="270" y="190" width="200" height="15" className="skeleton" />
          <rect x="270" y="215" width="300" height="15" className="skeleton" />
          <rect x="270" y="240" width="360" height="90" className="skeleton" />
          <rect x="270" y="340" width="180" height="20" className="skeleton" />
        </g>
        <g id="traces" transform="translate(0, 200)">
          <path d="M100 300 H250 V120" className="trace-flow" />
          <path d="M800 200 H650 V380" className="trace-flow" />
          <path d="M400 520 V380 H250" className="trace-flow" />
          <path d="M500 50 V120 H650" className="trace-flow" />
        </g>
      </svg>
    </div>
  </div>
);

// Add to globals.css: .grid-line { stroke: #222; stroke-width: 0.5; } .browser-frame { fill: #111; stroke: #666; stroke-width: 1; filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.9)); } .browser-top { fill: #1a1a1a; } .loading-text { font-family: Haettenschweiler, sans-serif; font-size: 14px; fill: #e4e4e4; } .skeleton { fill: #2d2d2d; rx: 4; ry: 4; animation: pulse 1.8s ease-in-out infinite; filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.02)); } @keyframes pulse { 0% { fill: #2d2d2d; } 50% { fill: #505050; } 100% { fill: #2d2d2d; } } .trace-flow { stroke-width: 1; fill: none; stroke-dasharray: 120 600; stroke-dashoffset: 720; animation: flow 5s linear infinite; opacity: 0.95; stroke-linejoin: round; filter: drop-shadow(0 0 8px currentColor) blur(0.5px); color: #00ccff; } .trace-flow:nth-child(1) { stroke: url(#traceGradient1); } .trace-flow:nth-child(2) { stroke: url(#traceGradient2); } .trace-flow:nth-child(3) { stroke: url(#traceGradient3); } .trace-flow:nth-child(4) { stroke: url(#traceGradient4); } @keyframes flow { from { stroke-dashoffset: 720; } to { stroke-dashoffset: 0; } }

// 12. LoaderGenerating
export const LoaderGenerating = ({ className = '' }) => (
  <div
    className={`loader-wrapper ${className}`}
    style={{
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '120px',
      width: 'auto',
      margin: '2rem',
      fontFamily: '"Poppins", sans-serif',
      fontSize: '1.6em',
      fontWeight: '600',
      userSelect: 'none',
      color: '#fff',
      scale: 2,
    }}
  >
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2 }}>G</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.205s' }}>e</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.31s' }}>n</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.415s' }}>e</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.521s' }}>r</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.626s' }}>a</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.731s' }}>t</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.837s' }}>i</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '0.942s' }}>n</span>
    <span className="loader-letter" style={{ display: 'inline-block', opacity: 0, animation: 'loader-letter-anim 4s infinite linear', zIndex: 2, animationDelay: '1.047s' }}>g</span>
    <div
      className="loader"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        height: '100%',
        width: '100%',
        zIndex: 1,
        backgroundColor: 'transparent',
        mask: 'repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px)',
      }}
    >
      <div
        style={{
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage:
            'radial-gradient(circle at 50% 50%, #ff0 0%, transparent 50%), radial-gradient(circle at 45% 45%, #f00 0%, transparent 45%), radial-gradient(circle at 55% 55%, #0ff 0%, transparent 45%), radial-gradient(circle at 45% 55%, #0f0 0%, transparent 45%), radial-gradient(circle at 55% 45%, #00f 0%, transparent 45%)',
          mask: 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%)',
          animation: 'transform-animation 2s infinite alternate, opacity-animation 4s infinite',
          animationTimingFunction: 'cubic-bezier(0.6, 0.8, 0.5, 1)',
        }}
      />
    </div>
  </div>
);

// Add to globals.css: @keyframes transform-animation { 0% { transform: translate(-55%); } 100% { transform: translate(55%); } } @keyframes opacity-animation { 0%, 100% { opacity: 0; } 15% { opacity: 1; } 65% { opacity: 0; } } @keyframes loader-letter-anim { 0% { opacity: 0; } 5% { opacity: 1; text-shadow: 0 0 4px #fff; transform: scale(1.1) translateY(-2px); } 20% { opacity: 0.2; } 100% { opacity: 0; } }

// Export all for easy import
export default {
  ButtonSave,
  SocialButtons,
  ButtonSkew,
  Button3D,
  CardEthereum,
  CardBlob,
  NotificationCard,
  InputSearch,
  InputAIChat,
  InputNewsletter,
  LoaderBrowser,
  LoaderGenerating,
};