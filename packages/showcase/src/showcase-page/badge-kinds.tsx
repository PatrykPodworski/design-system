import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Spinner } from "@workspace/ui/components/spinner"

/** Every badge variant, with an avatar and a spinner. */
export function BadgeKinds() {
  return (
    <>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="pink">Pink</Badge>
      <Badge variant="mint">Mint</Badge>
      <Badge variant="yellow">Yellow</Badge>
      <Avatar>
        <AvatarFallback>DS</AvatarFallback>
      </Avatar>
      <Spinner />
    </>
  )
}
