import { useEffect, useRef, MutableRefObject, ReactNode } from 'react';

type UseOutsideClickHandler = () => void;

const useOutsideClick = (
  ref: MutableRefObject<HTMLElement | null>,
  callback: UseOutsideClickHandler = () => {},
): void => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [ref, callback]);
};

type OutsideClickDetectorProps = {
  children: ReactNode;
  onOutsideClick: () => void;
};

const OutsideClickDetector = ({
  children,
  onOutsideClick,
}: OutsideClickDetectorProps) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  useOutsideClick(wrapperRef, onOutsideClick);

  return <div ref={wrapperRef}>{children}</div>;
};

export default OutsideClickDetector;
