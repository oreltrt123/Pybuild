"use client"

import dedent from "dedent"

/**
 * DESIGN LIBRARY
 * This file contains all reusable design components (buttons, cards, inputs, etc.)
 * The AI will use these designs as a base and adapt them to user requirements.
 *
 * USAGE INSTRUCTIONS FOR AI:
 * 1. When generating UI, ALWAYS use designs from this file as the foundation
 * 2. Select ONE consistent style per component type (e.g., Button1 for all buttons)
 * 3. Adapt colors, sizes, fonts based on user preferences while maintaining design consistency
 * 4. If user requests changes (size, font, color), modify ONLY those properties
 * 5. All designs should be converted to React JSX with Tailwind CSS
 */

export default {
  // ======================
  // BUTTONS
  // ======================
  BUTTONS: dedent`
    Available Button Designs (Select one per project and adapt consistently):

    1. SAVE POST BUTTON (Bookmark style with icon)
    Usage: Save, bookmark, favorite actions
    Base colors: Lime green (#a3e635)
    Features: Icon + text, hover effect, active border
    
    import React from 'react';
    const SaveButton = ({ children = 'Save Post', onClick, className = '' }) => {
      return (
        <button
          title="Save"
          onClick={onClick}
          className={\`cursor-pointer flex items-center fill-lime-400 bg-lime-950 hover:bg-lime-900 active:border active:border-lime-400 rounded-md duration-100 p-2 \${className}\`}
        >
          <svg viewBox="0 -0.5 25 25" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.5" d="M18.507 19.853V6.034C18.5116 5.49905 18.3034 4.98422 17.9283 4.60277C17.5532 4.22131 17.042 4.00449 16.507 4H8.50705C7.9721 4.00449 7.46085 4.22131 7.08577 4.60277C6.7107 4.98422 6.50252 5.49905 6.50705 6.034V19.853C6.45951 20.252 6.65541 20.6407 7.00441 20.8399C7.35342 21.039 7.78773 21.0099 8.10705 20.766L11.907 17.485C12.2496 17.1758 12.7705 17.1758 13.113 17.485L16.9071 20.767C17.2265 21.0111 17.6611 21.0402 18.0102 20.8407C18.3593 20.6413 18.5551 20.2522 18.507 19.853Z" clipRule="evenodd" fillRule="evenodd"></path>
          </svg>
          <span className="text-sm text-lime-400 font-bold pr-1">{children}</span>
        </button>
      );
    };


    2. SOCIAL MEDIA BUTTONS (Squircle icon buttons)
    Usage: Social links, external platforms
    Base colors: Various (GitHub, LinkedIn, YouTube, Discord)
    Features: Hover lift, custom clip-path, smooth animations
    
    import React from 'react';
    const SocialButtons = ({ links = [], className = '' }) => {
      const socialIcons = {
        github: (
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        ),
        linkedin: (
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        ),
        youtube: (
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        ),
        discord: (
          <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0189 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z" />
        ),
      };

      const colors = {
        github: 'from-gray-700 to-gray-900 border-gray-600/50',
        linkedin: 'from-blue-600 to-blue-800 border-blue-500/50',
        youtube: 'from-red-600 to-red-800 border-red-500/50',
        discord: 'from-indigo-600 to-indigo-800 border-indigo-500/50',
      };

      return (
        <>
          <svg width="0" height="0" className="absolute">
            <defs>
              <clipPath id="squircleClip" clipPathUnits="objectBoundingBox">
                <path d="M 0,0.5 C 0,0 0,0 0.5,0 S 1,0 1,0.5 1,1 0.5,1 0,1 0,0.5"></path>
              </clipPath>
            </defs>
          </svg>
          <div className={\`relative \${className}\`}>
            <div className="absolute inset-0 bg-black/20 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"></div>
            <div className="relative flex items-end gap-x-2 p-2">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative"
                >
                  <div
                    style={{ clipPath: 'url(#squircleClip)' }}
                    className={\`w-14 h-14 bg-gradient-to-br \${colors[link.type]} rounded-xl flex items-center justify-center shadow-lg border cursor-pointer transform transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-2 hover:shadow-2xl\`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-8 w-8 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {socialIcons[link.type]}
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </>
      );
    };
    // Usage: <SocialButtons links={[{ type: 'github', url: 'https://github.com' }, { type: 'linkedin', url: 'https://linkedin.com' }]} />


    3. SKEW HOVER BUTTON (Animated fill effect)
    Usage: Primary CTAs, submit buttons
    Base colors: Black background, white fill
    Features: Skewed fill animation, color inversion
    
    import React from 'react';
    const SkewButton = ({ children = 'Button', onClick, className = '' }) => {
      return (
        <button
          onClick={onClick}
          className={\`relative w-[6.5em] h-[2.3em] m-2 bg-black text-white border-none rounded-[0.625em] text-xl font-bold cursor-pointer overflow-hidden transition-colors duration-500 hover:text-black \${className}\`}
        >
          <span className="relative z-10">{children}</span>
          <span className="absolute inset-0 bg-white -left-[20%] -right-[20%] transform -skew-x-[45deg] scale-x-0 transition-transform duration-500 hover:scale-x-100 -z-10"></span>
        </button>
      );
    };


    4. 3D GRADIENT BUTTON (Neumorphic style)
    Usage: Professional forms, clean interfaces
    Base colors: Light gray gradient
    Features: Multiple shadow layers, 3D pressed effect
    
    import React from 'react';
    const GradientButton3D = ({ children = 'Button', onClick, className = '' }) => {
      return (
        <button
          onClick={onClick}
          className={\`flex items-center justify-center outline-none cursor-pointer w-[150px] h-[50px] rounded-[30px] border border-[#8F9092] transition-all duration-200 font-semibold text-sm text-[#606060] \${className}\`}
          style={{
            backgroundImage: 'linear-gradient(to top, #D8D9DB 0%, #fff 80%, #FDFDFD 100%)',
            textShadow: '0 1px #fff',
            boxShadow: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 3px 1px #FCFCFC, 0 6px 8px #D6D7D9, 0 -4px 4px #CECFD1, 0 -6px 4px #FEFEFE, inset 0 0 3px 3px #CECFD1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none';
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 3px 1px #FCFCFC, 0 6px 8px #D6D7D9, 0 -4px 4px #CECFD1, 0 -6px 4px #FEFEFE, inset 0 0 5px 3px #999, inset 0 0 30px #aaa';
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.boxShadow = '0 4px 3px 1px #FCFCFC, 0 6px 8px #D6D7D9, 0 -4px 4px #CECFD1, 0 -6px 4px #FEFEFE, inset 0 0 3px 3px #CECFD1';
          }}
        >
          {children}
        </button>
      );
    };

    
    ADAPTATION RULES FOR BUTTONS:
    - User wants "larger buttons"? → Change width/height or add padding
    - User wants different color? → Replace base colors (lime, black, etc.)
    - User wants rounded corners? → Adjust rounded values
    - Keep hover effects and transitions consistent throughout the site
    - If user says "change only the button color", keep size/font/animations the same
  `,

  // ======================
  // CARDS
  // ======================
  CARDS: dedent`
    Available Card Designs (Select one per project and adapt consistently):

    1. ETHEREUM CARD (Blur reveal with icon)
    Usage: Crypto, products, portfolios
    Base colors: Dark gray (#313131)
    Features: Icon blur on hover, floating animation, text reveal
    
    import React from 'react';
    const EthereumCard = ({ title = 'Ethereum', subtitle = 'Cryptocurrency', price = '1,654.34€', icon, className = '' }) => {
      return (
        <div className={\`relative w-[195px] h-[285px] bg-[#313131] rounded-[20px] flex flex-col items-center justify-center text-white transition-all duration-200 hover:scale-[1.04] hover:rotate-[-1deg] \${className}\`}>
          <svg className="absolute h-[30%] transition-all duration-200 z-10 group-hover:h-[65%] group-hover:blur-[7px] group-hover:animate-[float_3s_infinite]" xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" width="100%" height="100%" version="1.1" shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd" viewBox="0 0 784.37 1277.39">
            <g id="Layer_x0020_1">
              <g id="_1421394342400">
                <g>
                  <polygon fill="#343434" fillRule="nonzero" points="392.07,0 383.5,29.11 383.5,873.74 392.07,882.29 784.13,650.54"></polygon>
                  <polygon fill="#8C8C8C" fillRule="nonzero" points="392.07,0 -0,650.54 392.07,882.29 392.07,472.33"></polygon>
                  <polygon fill="#3C3C3B" fillRule="nonzero" points="392.07,956.52 387.24,962.41 387.24,1263.28 392.07,1277.38 784.37,724.89"></polygon>
                  <polygon fill="#8C8C8C" fillRule="nonzero" points="392.07,1277.38 392.07,956.52 -0,724.89"></polygon>
                  <polygon fill="#141414" fillRule="nonzero" points="392.07,882.29 784.13,650.54 392.07,472.33"></polygon>
                  <polygon fill="#393939" fillRule="nonzero" points="0,650.54 392.07,882.29 392.07,472.33"></polygon>
                </g>
              </g>
            </g>
          </svg>
          <div className="opacity-0 flex flex-col items-center justify-center gap-[15px] transition-opacity duration-200 z-20 group-hover:opacity-100">
            <p className="text-xl font-bold">{title}</p>
            <span className="text-xs text-gray-300">{subtitle}</span>
            <p className="text-[17px] font-bold">{price}</p>
          </div>
        </div>
      );
    };


    2. BLOB GLASSMORPHIC CARD (Animated blob background)
    Usage: Featured content, highlights
    Base colors: White with red blob
    Features: Moving blob animation, frosted glass overlay
    
    import React from 'react';
    const BlobCard = ({ children, blobColor = '#ff0000', className = '' }) => {
      return (
        <div className={\`relative w-[200px] h-[250px] rounded-[14px] overflow-hidden flex flex-col items-center justify-center \${className}\`} style={{ boxShadow: '20px 20px 60px #bebebe, -20px -20px 60px #ffffff' }}>
          <div className="absolute top-[5px] left-[5px] w-[190px] h-[240px] z-[2] bg-white/95 backdrop-blur-[24px] rounded-[10px] overflow-hidden outline outline-2 outline-white"></div>
          <div 
            className="absolute z-[1] top-1/2 left-1/2 w-[150px] h-[150px] rounded-full opacity-100 blur-[12px]"
            style={{ 
              backgroundColor: blobColor,
              animation: 'blobBounce 5s infinite ease'
            }}
          ></div>
          <div className="relative z-[3]">{children}</div>
          <style jsx>{\`
            @keyframes blobBounce {
              0% { transform: translate(-100%, -100%) translate3d(0, 0, 0); }
              25% { transform: translate(-100%, -100%) translate3d(100%, 0, 0); }
              50% { transform: translate(-100%, -100%) translate3d(100%, 100%, 0); }
              75% { transform: translate(-100%, -100%) translate3d(0, 100%, 0); }
              100% { transform: translate(-100%, -100%) translate3d(0, 0, 0); }
            }
          \`}</style>
        </div>
      );
    };


    3. NOTIFICATION CARD (Horizontal layout with gradient icon)
    Usage: Alerts, messages, updates
    Base colors: Dark gray (#353535)
    Features: Gradient icon, hover scale
    
    import React from 'react';
    const NotificationCard = ({ title = 'Title', time = '12 min ago', message = 'Notification message', className = '' }) => {
      return (
        <div className={\`w-full max-w-[290px] h-[70px] bg-[#353535] rounded-[20px] flex items-center justify-start backdrop-blur-[10px] transition-all duration-500 hover:cursor-pointer hover:scale-105 \${className}\`}>
          <div className="w-[50px] h-[50px] ml-[10px] rounded-[10px] bg-gradient-to-b from-[#d7cfcf] to-[#9198e5] transition-all duration-500"></div>
          <div className="w-[calc(100%-90px)] ml-[10px] text-white font-['Poppins',sans-serif]">
            <div className="flex items-center justify-between">
              <p className="text-base font-bold">{title}</p>
              <span className="text-[10px]">{time}</span>
            </div>
            <p className="text-xs font-light">{message}</p>
          </div>
        </div>
      );
    };

    
    ADAPTATION RULES FOR CARDS:
    - User wants "bigger cards"? → Increase width/height and padding
    - User wants different background? → Replace bg colors
    - User wants more rounded? → Increase rounded values
    - Keep consistent spacing between cards in layouts (gap-4, gap-6)
  `,

  // ======================
  // INPUT FIELDS
  // ======================
  INPUTS: dedent`
    Available Input Designs (Select one per project and adapt consistently):

    1. SEARCH INPUT (Keyboard shortcut style)
    Usage: Search bars, quick find
    Base colors: Dark gray (#3D3D3D)
    Features: Animated search icon, keyboard shortcut badge
    
    import React, { useState } from 'react';
    const SearchInput = ({ placeholder = 'Type here...', value, onChange, className = '' }) => {
      const [isValid, setIsValid] = useState(false);
      
      return (
        <label className={\`flex items-center box-border relative border border-transparent rounded-xl overflow-hidden bg-[#3D3D3D] p-[9px] cursor-text hover:border-gray-500 focus-within:bg-[#464646] focus-within:border-gray-500 \${className}\`}>
          <input
            type="text"
            name="text"
            required
            placeholder={placeholder}
            value={value}
            onChange={(e) => {
              onChange?.(e);
              setIsValid(e.target.value !== '');
            }}
            className={\`outline-none w-full border-none bg-transparent text-[rgb(162,162,162)] \${isValid ? 'w-[calc(100%-22px)] translate-x-[20px]' : ''}\`}
          />
          {!isValid && (
            <kbd className="absolute right-[7px] border border-[#393838] bg-gradient-to-b from-[#343434] to-[#6d6d6d] rounded-[3px] text-center text-xs w-[15px] cursor-pointer text-[#7e7e7e]" style={{ boxShadow: 'inset 0 -2px 0 0 #3f3f3f, inset 0 0 1px 1px rgb(94, 93, 93), 0 1px 2px 1px rgba(28, 28, 29, 0.4)' }}>
              /
            </kbd>
          )}
          {isValid && (
            <svg className="absolute w-3 h-auto text-[#7e7e7e]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56.966 56.966">
              <path d="M55.146 51.887 41.588 37.786A22.926 22.926 0 0 0 46.984 23c0-12.682-10.318-23-23-23s-23 10.318-23 23 10.318 23 23 23c4.761 0 9.298-1.436 13.177-4.162l13.661 14.208c.571.593 1.339.92 2.162.92.779 0 1.518-.297 2.079-.837a3.004 3.004 0 0 0 .083-4.242zM23.984 6c9.374 0 17 7.626 17 17s-7.626 17-17 17-17-7.626-17-17 7.626-17 17-17z" fill="currentColor" />
            </svg>
          )}
        </label>
      );
    };


    2. AI CHAT INPUT (File upload + message)
    Usage: Chat interfaces, message input
    Base colors: Dark (#2d2d2d)
    Features: File upload button, send icon animation
    
    import React, { useState } from 'react';
    const AIChatInput = ({ placeholder = 'Message...', value, onChange, onSend, onFileSelect, className = '' }) => {
      const [inputValue, setInputValue] = useState(value || '');
      
      return (
        <div className={\`w-fit h-[40px] flex items-center justify-center bg-[#2d2d2d] px-[15px] rounded-[10px] border border-[rgb(63,63,63)] focus-within:border-[rgb(110,110,110)] \${className}\`}>
          <div className="w-fit h-full flex items-center justify-center">
            <label className="cursor-pointer w-fit h-fit flex items-center justify-center relative group">
              <svg className="h-[18px]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 337 337">
                <circle strokeWidth="20" stroke="#6c6c6c" fill="none" r="158.5" cy="168.5" cx="168.5" className="transition-all duration-300 group-hover:stroke-white group-hover:fill-[#3c3c3c]"></circle>
                <path strokeLinecap="round" strokeWidth="25" stroke="#6c6c6c" d="M167.759 79V259" className="transition-all duration-300 group-hover:stroke-white"></path>
                <path strokeLinecap="round" strokeWidth="25" stroke="#6c6c6c" d="M79 167.138H259" className="transition-all duration-300 group-hover:stroke-white"></path>
              </svg>
              <span className="absolute -top-[40px] hidden opacity-0 group-hover:block group-hover:opacity-100 text-white text-[10px] whitespace-nowrap bg-black px-[10px] py-[6px] border border-[#3c3c3c] rounded-[5px] shadow-[0px_5px_10px_rgba(0,0,0,0.596)] transition-all duration-300">
                Add an image
              </span>
              <input type="file" className="hidden" onChange={onFileSelect} />
            </label>
          </div>
          <input
            required
            placeholder={placeholder}
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              onChange?.(e);
            }}
            className="w-[200px] h-full bg-transparent outline-none border-none pl-[10px] text-white"
          />
          <button
            onClick={onSend}
            className={\`w-fit h-full bg-transparent outline-none border-none flex items-center justify-center cursor-pointer transition-all duration-300 \${inputValue ? '[&_path]:fill-[#3c3c3c] [&_path]:stroke-white' : ''}\`}
          >
            <svg className="h-[18px] transition-all duration-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 664 663">
              <path fill="none" d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"></path>
              <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="33.67" stroke="#6c6c6c" d="M646.293 331.888L17.7538 17.6187L155.245 331.888M646.293 331.888L17.753 646.157L155.245 331.888M646.293 331.888L318.735 330.228L155.245 331.888"></path>
            </svg>
          </button>
        </div>
      );
    };


    3. SUBSCRIBE INPUT (Email with animated button)
    Usage: Newsletter, contact forms
    Base colors: Dark brown (#292524)
    Features: Icon, animated arrow, focus states
    
    import React, { useState } from 'react';
    const SubscribeInput = ({ placeholder = 'info@gmail.com', value, onChange, onSubscribe, className = '' }) => {
      return (
        <div className={\`w-fit h-[45px] rounded-[20px] p-[5px] flex items-center bg-[#292524] \${className}\`}>
          <svg className="w-[30px] fill-white ml-2 transition-all duration-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g>
              <g>
                <rect width="24" height="24" transform="rotate(180 12 12)" opacity="0"></rect>
                <path d="M20.79 11.34l-3.34-6.68A3 3 0 0 0 14.76 3H9.24a3 3 0 0 0-2.69 1.66l-3.34 6.68a2 2 0 0 0-.21.9V18a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-5.76a2 2 0 0 0-.21-.9zM8.34 5.55a1 1 0 0 1 .9-.55h5.52a1 1 0 0 1 .9.55L18.38 11H16a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1H5.62z"></path>
              </g>
            </g>
          </svg>
          <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="max-w-[170px] h-full border-none outline-none pl-[15px] bg-[#292524] text-white text-base"
            style={{ WebkitBoxShadow: '0 0 0px 1000px #292524 inset', WebkitTextFillColor: '#ffffff' }}
          />
          <button
            onClick={onSubscribe}
            className="h-full w-[95px] border-none rounded-[15px] text-black cursor-pointer bg-white font-medium overflow-hidden flex items-center justify-center relative transition-all duration-300 hover:text-white group active:scale-90"
          >
            <svg className="absolute mr-[150px] transition-all duration-300 group-hover:mr-0 group-hover:animate-[jello-vertical_0.9s_both] origin-right" xmlns="http://www.w3.org/2000/svg" width="30" height="10" viewBox="0 0 38 15">
              <path d="M10 7.519l-.939-.344h0l.939.344zm14.386-1.205l-.981-.192.981.192zm1.276 5.509l.537.843.148-.094.107-.139-.792-.611zm4.819-4.304l-.385-.923h0l.385.923zm7.227.707a1 1 0 0 0 0-1.414L31.343.448a1 1 0 0 0-1.414 0 1 1 0 0 0 0 1.414l5.657 5.657-5.657 5.657a1 1 0 0 0 1.414 1.414l6.364-6.364zM1 7.519l.554.833.029-.019.094-.061.361-.23 1.277-.77c1.054-.609 2.397-1.32 3.629-1.787.617-.234 1.17-.392 1.623-.455.477-.066.707-.008.788.034.025.013.031.021.039.034a.56.56 0 0 1 .058.235c.029.327-.047.906-.39 1.842l1.878.689c.383-1.044.571-1.949.505-2.705-.072-.815-.45-1.493-1.16-1.865-.627-.329-1.358-.332-1.993-.244-.659.092-1.367.305-2.056.566-1.381.523-2.833 1.297-3.921 1.925l-1.341.808-.385.245-.104.068-.028.018c-.011.007-.011.007.543.84zm8.061-.344c-.198.54-.328 1.038-.36 1.484-.032.441.024.94.325 1.364.319.45.786.64 1.21.697.403.054.824-.001 1.21-.09.775-.179 1.694-.566 2.633-1.014l3.023-1.554c2.115-1.122 4.107-2.168 5.476-2.524.329-.086.573-.117.742-.115s.195.038.161.014c-.15-.105.085-.139-.076.685l1.963.384c.192-.98.152-2.083-.74-2.707-.405-.283-.868-.37-1.28-.376s-.849.069-1.274.179c-1.65.43-3.888 1.621-5.909 2.693l-2.948 1.517c-.92.439-1.673.743-2.221.87-.276.064-.429.065-.492.057-.043-.006.066.003.155.127.07.099.024.131.038-.063.014-.187.078-.49.243-.94l-1.878-.689zm14.343-1.053c-.361 1.844-.474 3.185-.413 4.161.059.95.294 1.72.811 2.215.567.544 1.242.546 1.664.459a2.34 2.34 0 0 0 .502-.167l.15-.076.049-.028.018-.011c.013-.008.013-.008-.524-.852l-.536-.844.019-.012c-.038.018-.064.027-.084.032-.037.008.053-.013.125.056.021.02-.151-.135-.198-.895-.046-.734.034-1.887.38-3.652l-1.963-.384zm2.257 5.701l.791.611.024-.031.08-.101.311-.377 1.093-1.213c.922-.954 2.005-1.894 2.904-2.27l-.771-1.846c-1.31.547-2.637 1.758-3.572 2.725l-1.184 1.314-.341.414-.093.117-.025.032c-.01.013-.01.013.781.624zm5.204-3.381c.989-.413 1.791-.42 2.697-.307.871.108 2.083.385 3.437.385v-2c-1.197 0-2.041-.226-3.19-.369-1.114-.139-2.297-.146-3.715.447l.771 1.846z"></path>
            </svg>
            <span>Subscribe</span>
          </button>
          <style jsx>{\`
            @keyframes jello-vertical {
              0% { transform: scale3d(1, 1, 1); }
              30% { transform: scale3d(0.75, 1.25, 1); }
              40% { transform: scale3d(1.25, 0.75, 1); }
              50% { transform: scale3d(0.85, 1.15, 1); }
              65% { transform: scale3d(1.05, 0.95, 1); }
              75% { transform: scale3d(0.95, 1.05, 1); }
              100% { transform: scale3d(1, 1, 1); }
            }
          \`}</style>
        </div>
      );
    };

    
    ADAPTATION RULES FOR INPUTS:
    - User wants "larger inputs"? → Increase height and padding
    - User wants different colors? → Replace background and border colors
    - Always maintain label/input relationship and accessibility
  `,

  // ======================
  // LOADERS
  // ======================
  LOADERS: dedent`
    Available Loader Designs (Select one per project and adapt consistently):

    1. BROWSER LOADER (Skeleton screen with data flow)
    Usage: Page loading, data fetching
    Base colors: Dark theme (#111, #222)
    Features: Grid background, animated traces, skeleton elements
    
    import React from 'react';
    const BrowserLoader = ({ className = '' }) => {
      return (
        <div className={\`flex justify-center items-center h-full w-full overflow-hidden \${className}\`}>
          <div className="w-full h-full">
            <svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                <linearGradient id="traceGradient1" x1="250" y1="120" x2="100" y2="200" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00ccff" stopOpacity="1"></stop>
                  <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5"></stop>
                </linearGradient>
                <linearGradient id="traceGradient2" x1="650" y1="120" x2="800" y2="300" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00ccff" stopOpacity="1"></stop>
                  <stop offset="100%" stopColor="#00ccff" stopOpacity="0.5"></stop>
                </linearGradient>
              </defs>
              <g id="grid">
                {[...Array(17)].map((_, i) => (
                  <line key={\`v-\${i}\`} x1={i * 100} y1="0" x2={i * 100} y2="100%" stroke="#222" strokeWidth="0.5" />
                ))}
                {[...Array(9)].map((_, i) => (
                  <line key={\`h-\${i}\`} x1="0" y1={i * 100} x2="100%" y2={i * 100} stroke="#222" strokeWidth="0.5" />
                ))}
              </g>
              <g id="browser" transform="translate(0, 200)">
                <rect x="250" y="120" width="400" height="260" rx="8" ry="8" fill="#111" stroke="#666" strokeWidth="1" filter="drop-shadow(0 0 10px rgba(0, 0, 0, 0.9))" />
                <rect x="250" y="120" width="400" height="30" rx="8" ry="8" fill="#1a1a1a" />
                <text x="294" y="140" textAnchor="middle" fill="#e4e4e4" fontSize="14" fontFamily="sans-serif">Loading...</text>
                <rect x="270" y="160" width="360" height="20" fill="#2d2d2d" rx="4" ry="4">
                  <animate attributeName="fill" values="#2d2d2d;#505050;#2d2d2d" dur="1.8s" repeatCount="indefinite" />
                </rect>
                <rect x="270" y="190" width="200" height="15" fill="#2d2d2d" rx="4" ry="4">
                  <animate attributeName="fill" values="#2d2d2d;#505050;#2d2d2d" dur="1.8s" repeatCount="indefinite" />
                </rect>
                <rect x="270" y="215" width="300" height="15" fill="#2d2d2d" rx="4" ry="4">
                  <animate attributeName="fill" values="#2d2d2d;#505050;#2d2d2d" dur="1.8s" repeatCount="indefinite" />
                </rect>
              </g>
              <g id="traces" transform="translate(0, 200)">
                <path d="M100 300 H250 V120" stroke="url(#traceGradient1)" strokeWidth="1" fill="none" strokeDasharray="120 600" strokeLinejoin="round" filter="drop-shadow(0 0 8px currentColor) blur(0.5px)">
                  <animate attributeName="stroke-dashoffset" from="720" to="0" dur="5s" repeatCount="indefinite" />
                </path>
                <path d="M800 200 H650 V380" stroke="url(#traceGradient2)" strokeWidth="1" fill="none" strokeDasharray="120 600" strokeLinejoin="round" filter="drop-shadow(0 0 8px currentColor) blur(0.5px)">
                  <animate attributeName="stroke-dashoffset" from="720" to="0" dur="5s" repeatCount="indefinite" />
                </path>
              </g>
            </svg>
          </div>
        </div>
      );
    };


    2. GENERATING LOADER (Text reveal with rainbow blur)
    Usage: AI generation, processing states
    Base colors: White text with rainbow effect
    Features: Letter-by-letter animation, moving rainbow gradient
    
    import React from 'react';
    const GeneratingLoader = ({ text = 'Generating', className = '' }) => {
      return (
        <div className={\`relative flex items-center justify-center h-[120px] w-auto m-8 font-['Poppins',sans-serif] text-[1.6em] font-semibold select-none text-white scale-[2] \${className}\`}>
          {text.split('').map((letter, index) => (
            <span
              key={index}
              className="inline-block opacity-0"
              style={{
                animation: \`letterAnim 4s infinite linear \${index * 0.105}s\`,
                zIndex: 2,
              }}
            >
              {letter}
            </span>
          ))}
          <div 
            className="absolute top-0 left-0 h-full w-full z-[1] bg-transparent"
            style={{
              mask: 'repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px)',
              WebkitMask: 'repeating-linear-gradient(90deg, transparent 0, transparent 6px, black 7px, black 8px)',
            }}
          >
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, #ff0 0%, transparent 50%), radial-gradient(circle at 45% 45%, #f00 0%, transparent 45%), radial-gradient(circle at 55% 55%, #0ff 0%, transparent 45%), radial-gradient(circle at 45% 55%, #0f0 0%, transparent 45%), radial-gradient(circle at 55% 45%, #00f 0%, transparent 45%)',
                mask: 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%)',
                WebkitMask: 'radial-gradient(circle at 50% 50%, transparent 0%, transparent 10%, black 25%)',
                animation: 'transformAnim 2s infinite alternate, opacityAnim 4s infinite',
                animationTimingFunction: 'cubic-bezier(0.6, 0.8, 0.5, 1)',
              }}
            ></div>
          </div>
          <style jsx>{\`
            @keyframes letterAnim {
              0% { opacity: 0; }
              5% { opacity: 1; text-shadow: 0 0 4px #fff; transform: scale(1.1) translateY(-2px); }
              20% { opacity: 0.2; }
              100% { opacity: 0; }
            }
            @keyframes transformAnim {
              0% { transform: translate(-55%); }
              100% { transform: translate(55%); }
            }
            @keyframes opacityAnim {
              0%, 100% { opacity: 0; }
              15% { opacity: 1; }
              65% { opacity: 0; }
            }
          \`}</style>
        </div>
      );
    };

    
    ADAPTATION RULES FOR LOADERS:
    - User wants different colors? → Replace trace colors and gradient stops
    - User wants different text? → Change the text prop
    - Always use loaders for async operations (data fetching, form submission)
  `,

  // ======================
  // TYPOGRAPHY
  // ======================
  TYPOGRAPHY: dedent`
    Typography Guidelines (Apply consistently):

    1. HEADING STYLES
    
    // Large Hero Heading
    <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      Your Hero Text
    </h1>

    // Section Heading
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
      Section Title
    </h2>

    // Card Heading
    <h3 className="text-xl font-semibold text-gray-800">
      Card Title
    </h3>


    2. BODY TEXT STYLES
    
    // Primary Body Text
    <p className="text-base text-gray-700 leading-relaxed">
      Main content goes here...
    </p>

    // Secondary/Description Text
    <p className="text-sm text-gray-500">
      Supporting text or descriptions
    </p>

    // Small Print
    <p className="text-xs text-gray-400">
      Fine print or metadata
    </p>


    ADAPTATION RULES FOR TYPOGRAPHY:
    - User wants "larger text"? → Increase text-* size classes by one step
    - User wants "different font"? → Replace font-family in Tailwind config
    - User wants "bold headings"? → Use font-bold or font-extrabold
    - Always maintain hierarchy: h1 > h2 > h3 > body
  `,

  // ======================
  // USAGE INSTRUCTIONS
  // ======================
  USAGE_INSTRUCTIONS: dedent`
    ========================================
    HOW TO USE THIS DESIGN LIBRARY
    ========================================
    
    STEP 1: COMPONENT SELECTION
    - When user requests a website (e.g., "build me a blog site"), analyze what components are needed
    - Select ONE design style per component type from this library
    - Example: If building a blog → NotificationCard for posts, SaveButton for bookmarks, SearchInput for search
    
    
    STEP 2: COLOR ADAPTATION
    - Extract base colors from the selected designs
    - If user specifies colors (e.g., "make it purple"), replace ALL instances of the base color
    - Maintain color harmony: Use shades/tints of the primary color for consistency
    - Example: Purple theme → Replace lime colors with purple variants
    
    
    STEP 3: SIZE & SPACING ADAPTATION
    - If user wants "larger" elements → Increase width/height/padding
    - If user wants "smaller" elements → Decrease dimensions
    - Maintain consistent spacing between elements (use gap-4, gap-6, gap-8)
    - Example: "Make buttons larger" → Increase width and padding values
    
    
    STEP 4: STYLE MODIFICATIONS
    - If user requests specific changes (e.g., "rounder buttons"), modify ONLY that property
    - Keep all other design properties (colors, shadows, animations) intact
    - Example: "More rounded" → Increase rounded values
    
    
    STEP 5: CONSISTENCY ENFORCEMENT
    - Use the SAME component variant throughout the entire site
    - Don't mix different card styles on the same page unless explicitly requested
    - Apply the same hover effects, transitions, and animations site-wide
    
    
    IMPORTANT RULES:
    ✅ DO: Take complete designs from this file and adapt colors/sizes
    ✅ DO: Maintain the original animations and effects when adapting
    ✅ DO: Use consistent spacing and sizing throughout the site
    ✅ DO: Keep the design cohesive by using one style per component type
    
    ❌ DON'T: Create new components from scratch when designs exist here
    ❌ DON'T: Mix multiple button/card/input styles on the same page randomly
    ❌ DON'T: Remove hover effects or animations when adapting colors
    ❌ DON'T: Break the design hierarchy (headings should always be larger than body)
  `,
}
