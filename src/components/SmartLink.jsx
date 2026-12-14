import { Link } from 'react-router-dom';

/** Link whose target is only known at runtime: "/..." stays inside the portal, anything else is a normal link. */
export default function SmartLink({ href, children, ...props }) {
  if (href?.startsWith('/')) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} onClick={href === '#' ? (e) => e.preventDefault() : undefined} {...props}>
      {children}
    </a>
  );
}
