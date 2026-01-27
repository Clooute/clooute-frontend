'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, FileImage, Sparkles, X } from 'lucide-react';

interface MediaFile {
  file: File;
  preview: string;
  type: 'image' | 'gif';
}

interface PostBarProps {
  onPost?: (data: { content: string; ipoAmount: string; media: MediaFile[] }) => void;
}

const PostBar = ({ onPost }: PostBarProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [content, setContent] = useState('');
  const [ipoAmount, setIpoAmount] = useState('');
  const [media, setMedia] = useState<MediaFile[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const gifInputRef = useRef<HTMLInputElement>(null);

  // Handle click outside to collapse
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (!content && !ipoAmount && media.length === 0) {
          setIsExpanded(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [content, ipoAmount, media]);

  // Auto-focus textarea when expanded
  useEffect(() => {
    if (isExpanded && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isExpanded]);

  // Cleanup previews on unmount
  useEffect(() => {
    return () => {
      media.forEach((m) => URL.revokeObjectURL(m.preview));
    };
  }, [media]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'gif') => {
    const files = e.target.files;
    if (!files) return;

    const newMedia: MediaFile[] = [];
    
    Array.from(files).forEach((file) => {
      // Limit to 4 media files
      if (media.length + newMedia.length >= 4) return;
      
      const preview = URL.createObjectURL(file);
      newMedia.push({ file, preview, type });
    });

    setMedia((prev) => [...prev, ...newMedia]);
    setIsExpanded(true);
    
    // Reset input
    e.target.value = '';
  };

  const removeMedia = (index: number) => {
    setMedia((prev) => {
      const newMedia = [...prev];
      URL.revokeObjectURL(newMedia[index].preview);
      newMedia.splice(index, 1);
      return newMedia;
    });
  };

  const MIN_STAKE = 10;

  const handleIpoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow empty or valid number
    if (value === '' || (!isNaN(parseFloat(value)) && parseFloat(value) >= 0)) {
      setIpoAmount(value);
    }
  };

  const handlePost = () => {
    const stake = parseFloat(ipoAmount);
    const hasValidStake = !isNaN(stake) && stake >= MIN_STAKE;
    const hasContent = content.trim() || media.length > 0;
    
    if (hasContent && hasValidStake) {
      onPost?.({ content, ipoAmount, media });
      setContent('');
      setIpoAmount('');
      setMedia([]);
      setIsExpanded(false);
    }
  };

  const stake = parseFloat(ipoAmount);
  const hasValidStake = !isNaN(stake) && stake >= MIN_STAKE;
  const hasContent = content.trim() || media.length > 0;
  const isPostDisabled = !hasContent || !hasValidStake;

  return (
    <div ref={containerRef} className="w-full border-b border-[#2F3336]">
      {/* Hidden file inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFileSelect(e, 'image')}
      />
      <input
        ref={gifInputRef}
        type="file"
        accept="image/gif"
        className="hidden"
        onChange={(e) => handleFileSelect(e, 'gif')}
      />

      <motion.div
        className="p-4"
        initial={false}
        animate={{ paddingBottom: isExpanded ? '16px' : '16px' }}
      >
        <div>
          {/* Main Input */}
          <div
            onClick={() => setIsExpanded(true)}
            className="cursor-text"
          >
            {isExpanded ? (
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's your opinion?"
                className="w-full bg-transparent text-white text-lg placeholder-[#71767B] resize-none outline-none min-h-[60px]"
                rows={2}
              />
            ) : (
              <div className="py-2 text-lg text-[#71767B]">
                What&apos;s your opinion?
              </div>
            )}
          </div>

          {/* Media Preview */}
          <AnimatePresence>
            {media.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3"
              >
                <div className={`grid gap-2 ${
                  media.length === 1 ? 'grid-cols-1' : 
                  media.length === 2 ? 'grid-cols-2' : 
                  media.length === 3 ? 'grid-cols-2' : 'grid-cols-2'
                }`}>
                  {media.map((m, index) => (
                    <div
                      key={index}
                      className={`relative rounded-xl overflow-hidden bg-[#16181C] ${
                        media.length === 3 && index === 0 ? 'row-span-2' : ''
                      }`}
                    >
                      <img
                        src={m.preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover max-h-[300px]"
                      />
                      {/* Remove button */}
                      <button
                        onClick={() => removeMedia(index)}
                        className="absolute top-2 right-2 w-8 h-8 bg-black/70 hover:bg-black rounded-full flex items-center justify-center transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                      {/* Type badge */}
                      {m.type === 'gif' && (
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 rounded text-xs font-bold text-white">
                          GIF
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Expanded Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                {/* IPO Amount Section */}
                <div className={`mt-4 p-3 bg-[#16181C] rounded-xl border ${
                  ipoAmount && !hasValidStake ? 'border-red-500/50' : 'border-[#2F3336]'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-white font-medium">Initial Stake (IPO)</span>
                      <span className="text-xs text-red-400">*Required</span>
                    </div>
                    <span className="text-xs text-[#71767B]">Min ${MIN_STAKE}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#71767B]">$</span>
                    <input
                      type="number"
                      value={ipoAmount}
                      onChange={handleIpoChange}
                      placeholder="10.00"
                      min={MIN_STAKE}
                      step="0.01"
                      className="flex-1 bg-transparent text-white text-xl font-bold placeholder-[#3E4144] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="text-sm text-[#71767B]">USDC</span>
                  </div>
                  {ipoAmount && !hasValidStake && (
                    <p className="text-xs text-red-400 mt-2">
                      Minimum stake is ${MIN_STAKE}
                    </p>
                  )}
                  <p className="text-xs text-[#71767B] mt-2">
                    Back your opinion with skin in the game. Others can stake for or against.
                  </p>
                </div>

                {/* Divider */}
                <div className="h-px bg-[#2F3336] my-3" />

                {/* Action Bar */}
                <div className="flex items-center justify-between">
                  {/* Media Icons */}
                  <div className="flex items-center gap-1">
                    <IconButton 
                      onClick={() => imageInputRef.current?.click()}
                      disabled={media.length >= 4}
                    >
                      <ImageIcon className="w-[18px] h-[18px]" />
                    </IconButton>
                    <IconButton 
                      onClick={() => gifInputRef.current?.click()}
                      disabled={media.length >= 4}
                    >
                      <FileImage className="w-[18px] h-[18px]" />
                    </IconButton>
                    <IconButton onClick={() => console.log('AI Assistant')}>
                      <Sparkles className="w-[18px] h-[18px]" />
                    </IconButton>
                  </div>

                  {/* Post Button */}
                  <button
                    onClick={handlePost}
                    disabled={isPostDisabled}
                    className={`px-5 py-2 rounded-full font-bold text-sm transition-colors duration-200
                      ${isPostDisabled 
                        ? 'bg-[#8B5CF6]/50 text-white/50 cursor-not-allowed' 
                        : 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white'
                      }`}
                  >
                    Post
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapsed Action Bar */}
          {!isExpanded && (
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-1">
                <IconButton onClick={() => {
                  setIsExpanded(true);
                  setTimeout(() => imageInputRef.current?.click(), 100);
                }}>
                  <ImageIcon className="w-[18px] h-[18px]" />
                </IconButton>
                <IconButton onClick={() => {
                  setIsExpanded(true);
                  setTimeout(() => gifInputRef.current?.click(), 100);
                }}>
                  <FileImage className="w-[18px] h-[18px]" />
                </IconButton>
                <IconButton onClick={() => setIsExpanded(true)}>
                  <Sparkles className="w-[18px] h-[18px]" />
                </IconButton>
              </div>
              <button
                disabled
                className="px-5 py-2 rounded-full font-bold text-sm bg-[#8B5CF6]/50 text-white/50 cursor-not-allowed"
              >
                Post
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// Icon Button Component
const IconButton = ({ 
  children, 
  onClick, 
  disabled 
}: { 
  children: React.ReactNode; 
  onClick?: () => void;
  disabled?: boolean;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`p-2 rounded-full transition-colors duration-200 ${
      disabled 
        ? 'text-[#8B5CF6]/30 cursor-not-allowed' 
        : 'hover:bg-[#8B5CF6]/10 text-[#8B5CF6]'
    }`}
  >
    {children}
  </button>
);

export default PostBar;
