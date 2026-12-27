import { useLoaderData } from "expo-router"
import { json, StatusError } from "expo-server"
import { Text } from "react-native"

export async function loader(_request: unknown, { id }: Record<string, string | string[]>) {
  if (id === "1") return json({ title: "First post" })
  if (id === "thrown") throw new StatusError(404, "No such post")

  return json({ title: "No such post" }, { status: 404, headers: { "X-From-Loader": "yes" } })
}

export default function Post() {
  const post = useLoaderData<typeof loader>()
  return <Text>{post.title}</Text>
}
