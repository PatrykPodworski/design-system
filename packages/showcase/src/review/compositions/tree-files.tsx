import { FileIcon, FolderIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Tree, type TreeNode } from "@workspace/ui/components/tree"

const folderIcon = (
  <FolderIcon aria-hidden="true" className="text-muted-foreground" />
)
const fileIcon = (
  <FileIcon aria-hidden="true" className="text-muted-foreground" />
)

const files: TreeNode[] = [
  {
    id: "week-1",
    label: "Week 1",
    icon: folderIcon,
    children: [
      { id: "week-1/words.pdf", label: "Word list.pdf", icon: fileIcon },
      { id: "week-1/numbers.mp3", label: "Numbers to 100.mp3", icon: fileIcon },
    ],
  },
  {
    id: "week-2",
    label: "Week 2",
    icon: folderIcon,
    children: [
      { id: "week-2/menu.pdf", label: "A menu to read.pdf", icon: fileIcon },
      {
        id: "week-2/directions.mp3",
        label: "Asking the way, slow and fast.mp3",
        icon: fileIcon,
      },
    ],
  },
  { id: "plan.pdf", label: "Course plan.pdf", icon: fileIcon },
]

/** The files of a course in a card of an article or a lesson page. */
export function TreeFiles() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Files for this course</CardTitle>
        <CardDescription>5 files, 14 MB</CardDescription>
      </CardHeader>
      <CardContent>
        <Tree
          aria-label="Files for this course"
          nodes={files}
          defaultExpanded={["week-1"]}
          defaultSelected="week-1/words.pdf"
        />
      </CardContent>
    </Card>
  )
}
