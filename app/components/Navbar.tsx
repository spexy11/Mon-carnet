import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-800 p-4 text-white">
      <ul>
        <li>
          <Link href="/" className="hover:text-slate-400">
            Acceuil
          </Link>
        </li>
        <li>
          <link href="/blog" className="hover:text-slate-400">
            blog
          </link>
        </li>
        <li>
          <link href="/Todo" className="hover:text-slate-400">
            Todo
          </link>
        </li>
        <li className="md:ml-auto">
          <link href="/login" className="hover:text-slate-400">
            Connexion
          </link>
        </li>
      </ul>
    </nav>
  );
}
