interface NavbarProps {
  title: string
}

export default function Navbar({ title }: NavbarProps) {
  return (
    <nav className="bg-gray-800 px-4 py-3">
      <span className="text-white font-semibold text-sm">{title}</span>
    </nav>
  )
}
