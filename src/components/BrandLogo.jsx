/** The "by desire" logo. `size` is the height. Decorative: the link around it carries the name. */
export default function BrandLogo({ size = 44 }) {
  return <img src="/assets/logo.svg" alt="" width={Math.round((size * 403) / 182)} height={size} className="shrink-0 select-none [filter:var(--logo-filter)]" />;
}
