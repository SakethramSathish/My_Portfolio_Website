import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const body = document.body;
    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!ring || !dot) return;

    const onMouseMove = (e) => {
      dot.style.left = e.clientX + 'px'; 
      dot.style.top = e.clientY + 'px';
      ring.animate(
        { left: e.clientX + 'px', top: e.clientY + 'px' }, 
        { duration: 420, fill: 'forwards', easing: 'cubic-bezier(.22,1,.36,1)' }
      );
      body.classList.add('is-ready');
      
      const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
      const hoveredZone = hoveredElement?.closest('#work, #approach, #contact, .ticker');
      const hoveredValidator = hoveredElement?.closest('.project.tall');
      
      body.classList.toggle('light-cursor', Boolean(hoveredZone));
      body.classList.toggle('green-cursor', Boolean(hoveredValidator));
    };

    const onMouseLeave = () => {
      body.classList.remove('is-ready', 'cursor-hover', 'light-cursor', 'green-cursor');
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest('a') || target.closest('button') || target.closest('.project')) {
        body.classList.add('cursor-hover');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (target.closest('a') || target.closest('button') || target.closest('.project')) {
        body.classList.remove('cursor-hover');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true"></div>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true"></div>
    </>
  );
}
