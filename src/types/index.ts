// 프로젝트 전반에서 사용되는 공통 타입을 정의합니다

export interface User {
  id: string
  name: string
  email: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
}

// 필요한 타입을 여기에 추가하세요
