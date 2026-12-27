import { Link } from "expo-router"

export default function Home() {
  return (
    <>
      <Link href="/posts/1">A post</Link>
      <Link href="/posts/missing">A post that doesn't exist</Link>
    </>
  )
}
