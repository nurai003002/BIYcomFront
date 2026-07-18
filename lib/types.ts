export type Building = {
  id: string
  name: string
  location: string
  eta: string
  price: string
  rooms: string
  status: string
  image: string
}

export type Solution = {
  id: string
  title: string
  text: string
  icon: 'calendar' | 'percent' | 'car' | 'bank'
}

export type Testimonial = {
  id: string
  name: string
  role: string
  avatar: string
  rating: number
  text: string
}

export type NewsItem = {
  id: string
  title: string
  tag: string
  date: string
  image: string
}

export type Stat = { value: string; label: string }
