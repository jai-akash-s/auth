

export default function Main() {
  const handlelogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
  return (
    <div className='container py-5'>
      <nav className='d-flex justify-content-between align-items-center mb-4'>
        <h3 className='m-0'>Facebook</h3>
        <button className='btn btn-outline-danger' onClick={handlelogout}> Logout</button>
      </nav>
      <div className='text-center'>
        <h4>welcome User</h4>
        <p className='text-muted'>You are logged in.The page is protected by your JWT.</p>

      </div>
    </div>
  )
}


