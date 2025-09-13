import { logout } from "@/actions/action";

export default function Dashboard() {
  return (
    <div>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
