export default function HomePage() {

  // การสร้างตัวแปร
  const name = "Samit"

  return (
    <>
      <h1 className="text-4xl text-amber-600 font-bold animate-bounce">Hello, World!</h1>
      <p>Welcome {name} to my Next.js app!</p>

      <button>Submit</button>
    </>
  )
}