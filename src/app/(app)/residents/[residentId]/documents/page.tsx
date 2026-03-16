"use client"

import { GlassCard } from "@/components/shared/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  FileText,
  FolderOpen,
  Stethoscope,
  Scale,
  CreditCard,
  Download,
  Eye,
  Calendar,
  Upload,
  File,
  FileSpreadsheet,
  FileImage,
} from "lucide-react"

const documentCategories = [
  { name: "Admissions", icon: FolderOpen, count: 8, color: "text-[#76FB91] bg-[#76FB91]/10" },
  { name: "Medical Records", icon: Stethoscope, count: 15, color: "text-emerald-500 bg-emerald-500/10" },
  { name: "Legal", icon: Scale, count: 5, color: "text-purple-500 bg-purple-500/10" },
  { name: "Billing", icon: CreditCard, count: 12, color: "text-amber-500 bg-amber-500/10" },
]

const recentDocuments = [
  {
    id: "d1",
    name: "Admission Agreement",
    type: "PDF",
    category: "Admissions",
    date: "Jun 15, 2023",
    size: "2.4 MB",
    icon: FileText,
  },
  {
    id: "d2",
    name: "Physical Examination Report",
    type: "PDF",
    category: "Medical Records",
    date: "Dec 15, 2024",
    size: "1.8 MB",
    icon: FileText,
  },
  {
    id: "d3",
    name: "Power of Attorney",
    type: "PDF",
    category: "Legal",
    date: "Jun 10, 2023",
    size: "890 KB",
    icon: File,
  },
  {
    id: "d4",
    name: "Insurance Card Scan",
    type: "Image",
    category: "Admissions",
    date: "Jun 15, 2023",
    size: "420 KB",
    icon: FileImage,
  },
  {
    id: "d5",
    name: "December 2024 Invoice",
    type: "PDF",
    category: "Billing",
    date: "Dec 1, 2024",
    size: "156 KB",
    icon: FileSpreadsheet,
  },
  {
    id: "d6",
    name: "Care Plan Q4 2024",
    type: "PDF",
    category: "Medical Records",
    date: "Oct 1, 2024",
    size: "3.1 MB",
    icon: FileText,
  },
]

const categoryColors: Record<string, string> = {
  Admissions: "bg-[#76FB91]/10 text-[#76FB91] dark:text-[#76FB91]",
  "Medical Records": "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  Legal: "bg-purple-500/15 text-purple-700 dark:text-purple-400",
  Billing: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
}

export default function ResidentDocumentsPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Upload Button Row */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Document Management</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {documentCategories.reduce((sum, c) => sum + c.count, 0)} total documents on file
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Upload className="size-3.5 mr-1.5" />
          Upload Document
        </Button>
      </div>

      {/* Document Categories */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {documentCategories.map((cat) => (
          <GlassCard
            key={cat.name}
            className="cursor-pointer transition-all hover:scale-[1.02] hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className={`flex size-10 items-center justify-center rounded-full ${cat.color}`}>
                <cat.icon className="size-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.count} files</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Recent Documents */}
      <GlassCard>
        <div className="mb-4 flex items-center gap-2">
          <FileText className="size-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Recent Documents</h3>
        </div>
        <div className="space-y-2">
          {recentDocuments.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-3 rounded-lg border border-border/40 px-3 py-2.5 transition-colors hover:bg-muted/30"
            >
              {/* File Icon */}
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted/50">
                <doc.icon className="size-4 text-muted-foreground" />
              </div>

              {/* File Details */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{doc.name}</p>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="size-3" />
                  {doc.date}
                  <span className="text-border">|</span>
                  <span>{doc.size}</span>
                </div>
              </div>

              {/* Category Badge */}
              <Badge className={`text-[0.6rem] h-4 border-0 shrink-0 ${categoryColors[doc.category] || ""}`}>
                {doc.category}
              </Badge>

              {/* Type Badge */}
              <Badge variant="secondary" className="text-[0.6rem] h-4 shrink-0">
                {doc.type}
              </Badge>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                <Button variant="ghost" size="icon-xs" className="size-7">
                  <Eye className="size-3.5 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon-xs" className="size-7">
                  <Download className="size-3.5 text-muted-foreground" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
