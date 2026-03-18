export interface Comment {
  id: number
  user: string
  text: string
}

export interface Activity {
  id: number
  user: string
  type: string
  description: string
  xp?: number
  time: string
  liked: boolean
  likes: number
  comments: Comment[]
}
