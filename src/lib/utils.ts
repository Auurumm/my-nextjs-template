import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * className을 합치고 Tailwind 클래스 충돌을 해결하는 유틸 함수
 * 
 * @example
 * cn('px-2 py-1', 'px-3') // 'py-1 px-3'
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
