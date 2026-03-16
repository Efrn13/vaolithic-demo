"use client"

import { useParams } from "next/navigation"
import { useCommunity } from "@/providers/community-provider"
import { getResident } from "@/data/residents"
import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Calendar,
  Clock,
  Music,
  Palette,
  BookOpen,
  Dumbbell,
  Star,
  TrendingUp,
  Award,
} from "lucide-react"

const mockFavoriteActivities = [
  { name: "Morning Exercise", icon: Dumbbell, frequency: "5x/week" },
  { name: "Art Class", icon: Palette, frequency: "2x/week" },
  { name: "Book Club", icon: BookOpen, frequency: "1x/week" },
  { name: "Music Therapy", icon: Music, frequency: "2x/week" },
]

const mockRecentActivities = [
  {
    id: "a1",
    name: "Morning Tai Chi",
    date: "Jan 3, 2025",
    time: "8:00 AM - 8:45 AM",
    category: "Fitness",
    notes: "Participated fully. Good balance and engagement throughout session.",
    attended: true,
  },
  {
    id: "a2",
    name: "Watercolor Painting Class",
    date: "Jan 2, 2025",
    time: "2:00 PM - 3:30 PM",
    category: "Creative Arts",
    notes: "Created a beautiful landscape painting. Very focused and happy with result.",
    attended: true,
  },
  {
    id: "a3",
    name: "Movie Night: Classic Films",
    date: "Jan 1, 2025",
    time: "7:00 PM - 9:00 PM",
    category: "Social",
    notes: "Watched Casablanca. Enjoyed popcorn and socializing before the film.",
    attended: true,
  },
  {
    id: "a4",
    name: "Book Club Discussion",
    date: "Dec 31, 2024",
    time: "10:00 AM - 11:00 AM",
    category: "Educational",
    notes: "Discussed 'The Thursday Murder Club'. Led discussion on character analysis.",
    attended: true,
  },
  {
    id: "a5",
    name: "Garden Walk",
    date: "Dec 30, 2024",
    time: "3:00 PM - 3:45 PM",
    category: "Outdoor",
    notes: "Enjoyed walking in the courtyard garden. Mild weather.",
    attended: true,
  },
  {
    id: "a6",
    name: "Music Appreciation Hour",
    date: "Dec 29, 2024",
    time: "4:00 PM - 5:00 PM",
    category: "Music",
    notes: "Live piano performance. Sang along to several familiar songs.",
    attended: false,
  },
]

const categoryColors: Record<string, string> = {
  Fitness: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  "Creative Arts": "bg-purple-500/15 text-purple-700 dark:text-purple-400",
  Social: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  Educational: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  Outdoor: "bg-green-500/15 text-green-700 dark:text-green-400",
  Music: "bg-pink-500/15 text-pink-700 dark:text-pink-400",
}

export default function ResidentActivityPage() {
  const params = useParams()
  const { currentCommunity } = useCommunity()
  const resident = getResident(currentCommunity.id, params.residentId as string)

  if (!resident) return null

  const attendedCount = mockRecentActivities.filter(a => a.attended).length
  const totalCount = mockRecentActivities.length
  const attendanceRate = Math.round((attendedCount / totalCount) * 100)

  return (
    <div className="space-y-6 p-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
            <Calendar className="size-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Activities This Month</p>
            <p className="text-xl font-bold text-foreground">12</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/10">
            <TrendingUp className="size-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Attendance Rate</p>
            <p className="text-xl font-bold text-foreground">{attendanceRate}%</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex size-10 items-center justify-center rounded-full bg-purple-500/10">
            <Award className="size-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Social Engagement</p>
            <p className="text-xl font-bold text-foreground">High</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Favorite Activities */}
        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Star className="size-4 text-amber-500" />
            <h3 className="text-sm font-semibold text-foreground">Favorite Activities</h3>
          </div>
          <div className="space-y-3">
            {mockFavoriteActivities.map((act, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-border/40 px-3 py-2.5"
              >
                <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
                  <act.icon className="size-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{act.name}</p>
                </div>
                <Badge variant="secondary" className="text-[0.6rem] h-4 shrink-0">
                  {act.frequency}
                </Badge>
              </div>
            ))}
          </div>

          {/* Social Engagement Breakdown */}
          <div className="mt-6">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Engagement Metrics
            </p>
            <div className="space-y-2.5">
              {[
                { label: "Group Activities", value: 85, color: "bg-primary" },
                { label: "Social Interactions", value: 72, color: "bg-emerald-500" },
                { label: "Cognitive Engagement", value: 90, color: "bg-purple-500" },
                { label: "Physical Activity", value: 68, color: "bg-amber-500" },
              ].map((metric, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className="font-medium text-foreground">{metric.value}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-muted">
                    <div
                      className={`h-1.5 rounded-full ${metric.color}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Recent Activities Timeline */}
        <div className="lg:col-span-2">
          <GlassCard>
            <div className="mb-4 flex items-center gap-2">
              <Activity className="size-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Recent Activities</h3>
              <Badge variant="secondary" className="ml-auto text-[0.6rem] h-4">
                {attendedCount}/{totalCount} attended
              </Badge>
            </div>
            <div className="relative space-y-4">
              {/* Timeline line */}
              <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border/60" />

              {mockRecentActivities.map((act) => (
                <div key={act.id} className="relative flex gap-4 pl-1">
                  {/* Timeline dot */}
                  <div
                    className={`relative z-10 mt-1 flex size-[10px] shrink-0 items-center justify-center rounded-full ring-2 ring-background ${
                      act.attended ? "bg-primary" : "bg-muted-foreground/40"
                    }`}
                  />

                  {/* Content */}
                  <div className="flex-1 rounded-lg border border-border/40 p-3 -mt-0.5">
                    <div className="flex items-start justify-between mb-1.5">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{act.name}</p>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="size-3" />
                          {act.date}
                          <Clock className="size-3" />
                          {act.time}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2 shrink-0">
                        <Badge className={`text-[0.6rem] h-4 border-0 ${categoryColors[act.category] || ""}`}>
                          {act.category}
                        </Badge>
                        <Badge
                          className={`text-[0.6rem] h-4 border-0 ${
                            act.attended
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                              : "bg-gray-500/15 text-gray-600 dark:text-gray-400"
                          }`}
                        >
                          {act.attended ? "Attended" : "Missed"}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{act.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
