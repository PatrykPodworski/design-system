import { FileIcon, FolderIcon } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  DataList,
  DataListItem,
  DataListLabel,
  DataListValue,
} from "@workspace/ui/components/data-list"
import { Tree, type TreeNode } from "@workspace/ui/components/tree"

const folderIcon = (
  <FolderIcon aria-hidden="true" className="text-muted-foreground" />
)
const fileIcon = (
  <FileIcon aria-hidden="true" className="text-muted-foreground" />
)

const files: TreeNode[] = [
  {
    id: "src",
    label: "src",
    icon: folderIcon,
    children: [
      {
        id: "styles",
        label: "styles",
        icon: folderIcon,
        children: [{ id: "globals.css", label: "globals.css", icon: fileIcon }],
      },
      { id: "main.tsx", label: "main.tsx", icon: fileIcon },
    ],
  },
  { id: "index.html", label: "index.html", icon: fileIcon },
]

export function BlogAside() {
  return (
    <aside className="flex flex-1 basis-64 flex-col gap-6">
      <Card size="sm">
        <CardHeader>
          <CardTitle>About this post</CardTitle>
        </CardHeader>
        <CardContent>
          <DataList divided>
            <DataListItem>
              <DataListLabel>Published</DataListLabel>
              <DataListValue>17 November 2026</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Updated</DataListLabel>
              <DataListValue>18 December 2026</DataListValue>
            </DataListItem>
            <DataListItem>
              <DataListLabel>Reading time</DataListLabel>
              <DataListValue>4 minutes</DataListValue>
            </DataListItem>
          </DataList>
        </CardContent>
      </Card>
      <Card size="sm">
        <CardHeader>
          <CardTitle>Files in this post</CardTitle>
        </CardHeader>
        <CardContent>
          <Tree
            aria-label="Files in this post"
            nodes={files}
            defaultExpanded={["src", "styles"]}
            defaultSelected="globals.css"
          />
        </CardContent>
      </Card>
    </aside>
  )
}
