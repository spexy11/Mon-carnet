import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-800 p-4 text-white">
      <ul className="flex items-center gap-6">
        <li>
          <Link href="/" className="hover:text-slate-400">
            Acceuil
          </Link>
        </li>
        <li>
          <Link href="/blog" className="hover:text-slate-400">
            blog
          </Link>
        </li>
        <li>
          <Link href="/Todo" className="hover:text-slate-400">
            Todo
          </Link>
        </li>
        <li className="md:ml-auto">
          <Link href="/login" className="hover:text-slate-400">
            Connexion
          </Link>
        </li>
      </ul>
    </nav>
  );
}
