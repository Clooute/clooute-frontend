'use client';

import React, { useState } from 'react';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Repeat2, 
  Share, 
  MoreHorizontal,
  Sparkles,
  MessageCircle,
  BarChart3
} from 'lucide-react';

interface OpinionCardProps {
  id: string;
  author: {
    name: string;
    username: string;
    avatar?: string;
    verified?: boolean;
  };
  content: string;
  media?: {
    url: string;
    type: 'image' | 'gif';
  }[];
  stake: number;
  timestamp: string;
  stats: {
    agrees: number;
    disagrees: number;
    reposts: number;
    shares: number;
    comments: number;
  };
  isAiGenerated?: boolean;
  userVote?: 'agree' | 'disagree' | null;
  onAgree?: (id: string) => void;
  onDisagree?: (id: string) => void;
  onRepost?: (id: string) => void;
  onShare?: (id: string) => void;
  onComment?: (id: string) => void;
}

const OpinionCard = ({
  id,
  author,
  content,
  media,
  stake,
  timestamp,
  stats,
  isAiGenerated,
  userVote,
  onAgree,
  onDisagree,
  onRepost,
  onShare,
  onComment,
}: OpinionCardProps) => {
  const [vote, setVote] = useState<'agree' | 'disagree' | null>(userVote || null);
  const [localStats, setLocalStats] = useState(stats);

  const handleAgree = () => {
    if (vote === 'agree') {
      setVote(null);
      setLocalStats(prev => ({ ...prev, agrees: prev.agrees - 1 }));
    } else {
      if (vote === 'disagree') {
        setLocalStats(prev => ({ ...prev, disagrees: prev.disagrees - 1 }));
      }
      setVote('agree');
      setLocalStats(prev => ({ ...prev, agrees: prev.agrees + 1 }));
    }
    onAgree?.(id);
  };

  const handleDisagree = () => {
    if (vote === 'disagree') {
      setVote(null);
      setLocalStats(prev => ({ ...prev, disagrees: prev.disagrees - 1 }));
    } else {
      if (vote === 'agree') {
        setLocalStats(prev => ({ ...prev, agrees: prev.agrees - 1 }));
      }
      setVote('disagree');
      setLocalStats(prev => ({ ...prev, disagrees: prev.disagrees + 1 }));
    }
    onDisagree?.(id);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <article className="px-4 py-3 border-b border-[#2F3336] hover:bg-white/[0.03] transition-colors cursor-pointer">
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] flex items-center justify-center overflow-hidden">
            {author.avatar ? (
              <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-white text-sm font-bold">
                {author.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 min-w-0">
              <span className="font-bold text-white truncate">{author.name}</span>
              {author.verified && (
                <svg className="w-4 h-4 text-[#8B5CF6]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.71-3.998-3.818-3.998-.47 0-.92.084-1.336.25C14.818 2.415 13.51 1.5 12 1.5s-2.816.917-3.437 2.25c-.415-.165-.866-.25-1.336-.25-2.11 0-3.818 1.79-3.818 4 0 .494.083.964.237 1.4-1.272.65-2.147 2.018-2.147 3.6 0 1.495.782 2.798 1.942 3.486-.02.17-.032.34-.032.514 0 2.21 1.708 4 3.818 4 .47 0 .92-.086 1.335-.25.62 1.334 1.926 2.25 3.437 2.25 1.512 0 2.818-.916 3.437-2.25.415.163.865.248 1.336.248 2.11 0 3.818-1.79 3.818-4 0-.174-.012-.344-.033-.513 1.158-.687 1.943-1.99 1.943-3.484zm-6.616-3.334l-4.334 6.5c-.145.217-.382.334-.625.334-.143 0-.288-.04-.416-.126l-.115-.094-2.415-2.415c-.293-.293-.293-.768 0-1.06s.768-.294 1.06 0l1.77 1.767 3.825-5.74c.23-.345.696-.436 1.04-.207.346.23.44.696.21 1.04z" />
                </svg>
              )}
              {isAiGenerated && (
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
              )}
              <span className="text-[#71767B] truncate">@{author.username}</span>
              <span className="text-[#71767B]">·</span>
              <span className="text-[#71767B] hover:underline">{timestamp}</span>
            </div>
            <button className="p-2 -mr-2 rounded-full hover:bg-[#8B5CF6]/10 text-[#71767B] hover:text-[#8B5CF6] transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Opinion Content */}
          <div className="mt-1">
            <p className="text-white text-[15px] leading-normal whitespace-pre-wrap">{content}</p>
          </div>

          {/* Media */}
          {media && media.length > 0 && (
            <div className={`mt-3 rounded-2xl overflow-hidden border border-[#2F3336] grid gap-0.5 ${
              media.length === 1 ? 'grid-cols-1' : 
              media.length === 2 ? 'grid-cols-2' : 
              media.length === 3 ? 'grid-cols-2' : 'grid-cols-2'
            }`}>
              {media.map((m, index) => (
                <div
                  key={index}
                  className={`relative bg-[#16181C] ${
                    media.length === 3 && index === 0 ? 'row-span-2' : ''
                  }`}
                >
                  <img
                    src={m.url}
                    alt={`Media ${index + 1}`}
                    className="w-full h-full object-cover max-h-[300px]"
                  />
                  {m.type === 'gif' && (
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 rounded text-xs font-bold text-white">
                      GIF
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Stake Badge */}
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-[#16181C] rounded-full border border-[#2F3336]">
            <BarChart3 className="w-4 h-4 text-[#00BA7C]" />
            <span className="text-sm">
              <span className="text-[#71767B]">Staked:</span>
              <span className="text-[#00BA7C] font-bold ml-1">${stake.toFixed(2)}</span>
            </span>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mt-3 -ml-2 max-w-md">
            {/* Comments */}
            <ActionButton
              icon={<MessageCircle className="w-[18px] h-[18px]" />}
              count={localStats.comments}
              onClick={() => onComment?.(id)}
              hoverColor="hover:text-[#1D9BF0] hover:bg-[#1D9BF0]/10"
            />

            {/* Agree (Like) */}
            <ActionButton
              icon={<ThumbsUp className={`w-[18px] h-[18px] ${vote === 'agree' ? 'fill-current' : ''}`} />}
              count={localStats.agrees}
              onClick={handleAgree}
              active={vote === 'agree'}
              activeColor="text-[#00BA7C]"
              hoverColor="hover:text-[#00BA7C] hover:bg-[#00BA7C]/10"
            />

            {/* Disagree (Unlike) */}
            <ActionButton
              icon={<ThumbsDown className={`w-[18px] h-[18px] ${vote === 'disagree' ? 'fill-current' : ''}`} />}
              count={localStats.disagrees}
              onClick={handleDisagree}
              active={vote === 'disagree'}
              activeColor="text-[#F91880]"
              hoverColor="hover:text-[#F91880] hover:bg-[#F91880]/10"
            />

            {/* Repost */}
            <ActionButton
              icon={<Repeat2 className="w-[18px] h-[18px]" />}
              count={localStats.reposts}
              onClick={() => onRepost?.(id)}
              hoverColor="hover:text-[#00BA7C] hover:bg-[#00BA7C]/10"
            />

            {/* Share */}
            <ActionButton
              icon={<Share className="w-[18px] h-[18px]" />}
              count={localStats.shares}
              onClick={() => onShare?.(id)}
              hoverColor="hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10"
            />
          </div>
        </div>
      </div>
    </article>
  );
};

// Action Button Component
interface ActionButtonProps {
  icon: React.ReactNode;
  count?: number;
  onClick?: () => void;
  active?: boolean;
  activeColor?: string;
  hoverColor?: string;
}

const ActionButton = ({ 
  icon, 
  count, 
  onClick, 
  active, 
  activeColor = '',
  hoverColor = 'hover:text-[#8B5CF6] hover:bg-[#8B5CF6]/10'
}: ActionButtonProps) => {
  const formatCount = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      className={`flex items-center gap-1 p-2 rounded-full transition-colors group ${
        active ? activeColor : 'text-[#71767B]'
      } ${hoverColor}`}
    >
      {icon}
      {count !== undefined && count > 0 && (
        <span className="text-sm min-w-[1.5rem]">{formatCount(count)}</span>
      )}
    </button>
  );
};

export default OpinionCard;
