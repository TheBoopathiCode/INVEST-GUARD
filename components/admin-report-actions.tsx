"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, CheckCircle, X, AlertTriangle, Archive } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface AdminReportActionsProps {
  report: any
}

export function AdminReportActions({ report }: AdminReportActionsProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const updateReportStatus = async (status: string, action: string) => {
    setIsLoading(true)
    try {
      const supabase = createClient()

      // Update report status
      const { error: updateError } = await supabase
        .from("scam_reports")
        .update({
          status,
          updated_at: new Date().toISOString(),
          verified_by: status === "verified" ? (await supabase.auth.getUser()).data.user?.id : null,
        })
        .eq("id", report.id)

      if (updateError) throw updateError

      // Log admin activity
      const { error: logError } = await supabase.from("admin_activity_log").insert({
        admin_id: (await supabase.auth.getUser()).data.user?.id,
        action: `${action} scam report`,
        target_type: "scam_report",
        target_id: report.id,
        details: {
          platform_name: report.platform_name,
          previous_status: report.status,
          new_status: status,
        },
      })

      if (logError) console.error("Failed to log admin activity:", logError)

      toast({
        title: "Success",
        description: `Report ${action.toLowerCase()} successfully`,
      })

      router.refresh()
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${action.toLowerCase()} report`,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0" disabled={isLoading}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {report.status === "pending" && (
          <>
            <DropdownMenuItem onClick={() => updateReportStatus("verified", "Verified")}>
              <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
              Verify as Scam
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => updateReportStatus("false_positive", "Marked as False Positive")}>
              <X className="mr-2 h-4 w-4 text-red-600" />
              Mark as False Positive
            </DropdownMenuItem>
          </>
        )}
        {report.status === "verified" && (
          <DropdownMenuItem onClick={() => updateReportStatus("resolved", "Resolved")}>
            <Archive className="mr-2 h-4 w-4 text-blue-600" />
            Mark as Resolved
          </DropdownMenuItem>
        )}
        {report.status === "false_positive" && (
          <DropdownMenuItem onClick={() => updateReportStatus("pending", "Reopened")}>
            <AlertTriangle className="mr-2 h-4 w-4 text-yellow-600" />
            Reopen for Review
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
