import Brand from "./Brand";
import Menu from "./Menu";

export default function Header() {
  return (
    <header className="gutter site-header flex items-center justify-between">
      <a className="brand-link" href="#top" aria-label="LDXR home"><Brand /></a>
      <Menu />
    </header>
  );
}
