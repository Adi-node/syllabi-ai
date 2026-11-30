import { useAuth0 } from "@auth0/auth0-react"

function Dashboard() {
    const { user } = useAuth0();
  return (
    <div>
      Dashboard Page
      {user && (
        <pre>{JSON.stringify(user)}</pre>
      )}
    </div>
  )
}

export default Dashboard
