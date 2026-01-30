function Dashboard() {
  const username = localStorage.getItem("username");

  return (
    <div>
      <h1>Welcome {username || "User"}</h1>
    </div>
  );
}
export default Dashboard;
