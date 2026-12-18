import { BellIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

/** Every button variant and size. */
export function ButtonKinds() {
  return (
    <>
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
      <Button size="xl">Extra large</Button>
      <Button size="icon" aria-label="Notifications">
        <BellIcon />
      </Button>
    </>
  )
}
