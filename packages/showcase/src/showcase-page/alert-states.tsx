import {
  CircleCheckIcon,
  InfoIcon,
  MessageSquareIcon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"

const alerts = [
  {
    variant: "default",
    Icon: MessageSquareIcon,
    title: "Note",
    text: "Theme tokens come from one globals.css shared by all apps.",
  },
  {
    variant: "info",
    Icon: InfoIcon,
    title: "Info",
    text: "The next backup starts at 18:00.",
  },
  {
    variant: "success",
    Icon: CircleCheckIcon,
    title: "Success",
    text: "All 24 checks passed.",
  },
  {
    variant: "warning",
    Icon: TriangleAlertIcon,
    title: "Warning",
    text: "The certificate ends in 5 days.",
  },
  {
    variant: "destructive",
    Icon: OctagonXIcon,
    title: "Error",
    text: "The file could not be saved.",
  },
] as const

export function AlertStates() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      {alerts.map(({ variant, Icon, title, text }) => (
        <Alert key={variant} variant={variant}>
          <Icon />
          <AlertTitle>{title}</AlertTitle>
          <AlertDescription>{text}</AlertDescription>
        </Alert>
      ))}
    </div>
  )
}
