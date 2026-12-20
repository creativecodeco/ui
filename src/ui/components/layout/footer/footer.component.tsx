import { useId } from 'react';
import cls from 'classnames';

import type { FooterType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeUrl } from '@/utils';

const getSafeRel = (target?: string, rel?: string): string | undefined => {
  if (target !== '_blank') {
    return rel;
  }

  const tokens = new Set((rel ?? '').split(/\s+/).filter(Boolean));
  tokens.add('noopener');
  tokens.add('noreferrer');
  return Array.from(tokens).join(' ');
};

const Footer = ({
  ref,
  sections = [],
  aside,
  center = false,
  horizontal = true,
  children,
  className,
  ...restProps
}: FooterType) => {
  const footerId = useId();

  return (
    <footer
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'footer bg-base-200 text-base-content p-10',
        {
          'footer-center': center,
          'sm:footer-horizontal': horizontal,
          'footer-vertical': !horizontal
        },
        className
      )}
    >
      {aside && <aside>{aside}</aside>}
      {sections.map((section, index) => {
        const headingId = `${footerId}-section-${index}`;
        return (
          <nav
            key={section.id ?? index}
            aria-labelledby={section.title ? headingId : undefined}
          >
            {section.title && (
              <h6 id={headingId} className='footer-title'>
                {section.title}
              </h6>
            )}
            {section.links?.map((link, linkIdx) =>
              link.href ? (
                <a
                  key={link.id ?? linkIdx}
                  href={sanitizeUrl(link.href)}
                  target={link.target}
                  rel={getSafeRel(link.target, link.rel)}
                  onClick={link.onClick}
                  className='link link-hover'
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.id ?? linkIdx}
                  type='button'
                  onClick={link.onClick}
                  className='link link-hover text-left bg-transparent border-0 p-0'
                >
                  {link.label}
                </button>
              )
            )}
            {section.content}
          </nav>
        );
      })}
      {children}
    </footer>
  );
};

export default Footer;
