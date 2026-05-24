import {
  Activity,
  Award,
  Baby,
  Bone,
  Brain,
  Droplets,
  Flame,
  Flower2,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Moon,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Wind,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  bone: Bone,
  activity: Activity,
  flame: Flame,
  wind: Wind,
  leaf: Leaf,
  sparkles: Sparkles,
  scissors: Scissors,
  droplets: Droplets,
  'heart-pulse': HeartPulse,
  moon: Moon,
  brain: Brain,
  baby: Baby,
  star: Star,
  flower2: Flower2,
  'shield-check': ShieldCheck,
  target: Target,
  award: Award,
  'heart-handshake': HeartHandshake,
  spa: Flower2,
}

export function DynamicIcon({
  name,
  className = 'w-6 h-6',
}: {
  name: string
  className?: string
}) {
  const Icon = iconMap[name] ?? Leaf
  return <Icon className={className} strokeWidth={1.5} />
}
