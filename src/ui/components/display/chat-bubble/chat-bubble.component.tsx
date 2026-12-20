import cls from 'classnames';

import type { ChatBubbleType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const ChatBubble = ({
  ref,
  message,
  position = 'start',
  color,
  avatar,
  header,
  time,
  footer,
  className,
  ...restProps
}: ChatBubbleType) => {
  const safeAvatarUrl =
    typeof avatar === 'string' ? sanitizeMediaUrl(avatar, '') : '';
  const hasAvatar =
    typeof avatar === 'string' ? Boolean(safeAvatarUrl) : Boolean(avatar);

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'chat',
        {
          'chat-start': position === 'start',
          'chat-end': position === 'end'
        },
        className
      )}
    >
      {hasAvatar && (
        <div className='chat-image avatar'>
          <div className='w-10 rounded-full'>
            {typeof avatar === 'string' ? (
              <img src={safeAvatarUrl} alt='Avatar' />
            ) : (
              avatar
            )}
          </div>
        </div>
      )}

      {(header || time) && (
        <div className='chat-header text-xs gap-1 opacity-75'>
          {header}
          {time && <time className='ml-1 text-xs opacity-50'>{time}</time>}
        </div>
      )}

      <div
        className={cls('chat-bubble', {
          [`chat-bubble-${color}`]: Boolean(color)
        })}
      >
        {message}
      </div>

      {footer && (
        <div className='chat-footer text-xs opacity-50 mt-1'>{footer}</div>
      )}
    </div>
  );
};

export default ChatBubble;
