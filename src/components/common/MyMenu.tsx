import { Link } from "react-router-dom";
import { getNavMenu } from "../../routes/route";
import { storeUser } from "../../store/storeUser";

interface MyMenuProps {
  onNavigate?: () => void;
}

export function MyMenu({ onNavigate }: MyMenuProps) {
  const { user } = storeUser();
  const menu = Object.entries(getNavMenu(!!user));

  return (
    <nav>
      {menu.map(([name, item]) => (
        <MenuItem
          key={item.path}
          name={name}
          path={item.path}
          onClick={onNavigate}
        />
      ))}
    </nav>
  );
}

interface _MenuItem {
  name: string;
  path: string;
  onClick?: () => void;
}

function MenuItem({ name, path, onClick }: _MenuItem) {
  return (
    <Link to={path} className="my-menu-item" onClick={() => onClick?.()}>
      {name}
    </Link>
  );
}
