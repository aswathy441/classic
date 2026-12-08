/* eslint-disable @next/next/no-img-element */
export default function Logo({ light = false }) {
  return (
    <img
      src={light ? "/images/logo-footer.png" : "/images/logo-header.png"}
      alt="Classic Furnishing"
      width={140}
      height={40}
      className="h-9 w-auto md:h-10"
    />
  );
}